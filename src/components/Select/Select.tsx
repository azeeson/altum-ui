import type {
	SelectProps,
	SelectSelectionMode,
} from './Select.types';
export type {
	SelectInputProps,
	SelectOption,
	SelectProps,
	SelectSelectionMode,
} from './Select.types';

import {
	useId,
	useRef,
	useState,
	type KeyboardEvent,
	type MouseEvent,
} from 'react';
import type {DropdownPopup, DropdownTriggerSlotProps} from '../Dropdown/Dropdown';
import {Dropdown} from '../Dropdown/Dropdown';
import type {ListboxHandle} from '../Listbox/Listbox';
import {PopoverList} from '../internal/PopoverList/PopoverList';
import {IconChevronDown} from '../../icons/icons/IconChevronDown';
import {FieldBaseIcon, TextField} from '../TextField/TextField';
import {useControlledState} from '../../hooks/useControlledState';
import {useLocale} from '../../locales/localeContext';
import {cn} from '../../core/utils/cn';
import {uEvMerge} from '../../core/utils/bundle';
import {getFormControlState} from '../../core/utils/form';
import {hidePopover, popoverFromInvoker, showPopover} from '../../core/utils/popover';
import {handleListHighlightKeyDown, isKey} from '../../core/utils/keyboard';
import {
	getListboxOptionDomId,
	getListboxOptionText,
	getListboxPath,
	resolveSelectedOptions,
} from '../../core/utils/listboxOptions';
import {customSelectRu as ru_customSelect} from '../../locales/domains/fields';
import {selectRu as ru_select} from '../../locales/domains/fields';
import selectField from '../../styles/selectField.module.css';
import styles from './Select.module.css';
import {usePopoverFieldTrigger} from '../internal/PopoverFieldTrigger/usePopoverFieldTrigger';

const localeFallback = {
	select: ru_select,
	customSelect: ru_customSelect,
};

function toValueArray(
	mode: SelectSelectionMode,
	value: string | string[] | undefined,
): string[] {
	if (value === undefined) return [];
	if (mode === 'multiple' || mode === 'path') {
		return Array.isArray(value) ? value : value ? [value] : [];
	}
	if (Array.isArray(value)) return value[0] ? [value[0]] : [];
	return value ? [value] : [];
}

function defaultEmptyValue(mode: SelectSelectionMode): string | string[] {
	return mode === 'single' ? '' : [];
}

type HighlightStep = Parameters<ListboxHandle['moveHighlight']>[0];

function isTextTriggerAs(as: string | undefined): boolean {
	return as === 'input' || as === 'textarea';
}

/**
 * Выбор из списка: одно поле и панель с опциями.
 * Печатный триггер и chips задают `AutocompleteField`, `MultiSelect` через `inputProps`.
 *
 * @component
 * @example
 * <Select options={options} value={city} onChangeValue={setCity} label="Город" filterable />
 */
export const Select = <Mode extends SelectSelectionMode = 'single'>({
	options,
	groups,
	selectionMode,
	value: controlledValue,
	defaultValue,
	onChangeValue,
	onFocus,
	onBlur,
	open: openProp,
	defaultOpen = false,
	onOpenChange,
	disabled = false,
	readOnly = false,
	closeOnSelect,
	filterFn,
	filterQuery: controlledFilterQuery,
	defaultFilterQuery = '',
	onFilterQueryChange,
	placeholder,
	loading = false,
	empty,
	separator = ' / ',
	popupRole = 'listbox',
	filterable = false,
	filterPlaceholder,
	align = 'auto',
	widthMode,
	mobileTitle,
	mobileLeftControls,
	mobileRightControls,
	panelScroll = 'overlay',
	navigation,
	useVirtualizer,
	highlightedIndex,
	onHighlightChange,
	showCheck,
	noOptionsText: noOptionsTextProp,
	preventOptionMouseDown,
	listAriaLabel,
	inputProps,
	popupClassName,
	rootRef,
	className = '',
	id: providedId,
	label,
	labelPosition,
	size = 'md',
	width = 'full',
	colSpan,
	prefix,
	postfix,
	error,
	description,
	highlighted,
	onClear,
	clearLabel,
	'aria-label': ariaLabel,
	'aria-labelledby': ariaLabelledBy,
}: SelectProps<Mode>) => {
	const mode = (selectionMode ?? 'single') as SelectSelectionMode;
	const {t} = useLocale(localeFallback);
	const generatedId = useId();
	const listboxId = `${generatedId}-listbox`;
	const triggerId = providedId ?? `${generatedId}-trigger`;
	const listboxRef = useRef<ListboxHandle | null>(null);
	const popupRef = useRef<DropdownPopup | null>(null);
	const noOptionsText = noOptionsTextProp ?? t('customSelect.noOptions');
	const {
		onClick: inputOnClick,
		onKeyDown: inputOnKeyDown,
		onFocus: inputOnFocus,
		onBlur: inputOnBlur,
		onPointerDown: inputOnPointerDown,
		rootRef: inputRootRef,
		className: inputClassName,
		wrapperClassName: inputWrapperClassName,
		children: inputChildren,
		...inputRest
	} = inputProps ?? {};
	const isTextTrigger = isTextTriggerAs(inputProps?.as);
	const mergedTriggerFocus = uEvMerge(onFocus, inputOnFocus);
	const mergedTriggerBlur = uEvMerge(onBlur, inputOnBlur);

	const [rawValue, setRawValue] = useControlledState<string | string[]>(
		controlledValue as string | string[] | undefined,
		(defaultValue as string | string[] | undefined) ?? defaultEmptyValue(mode),
	);
	const valueArray = toValueArray(mode, rawValue);
	const [filterQuery, setFilterQueryState, isFilterControlled] = useControlledState(
		controlledFilterQuery,
		defaultFilterQuery,
	);
	/** `aria-expanded` для input/div-триггера: браузер ставит его только button+popovertarget. */
	const [listOpen, setListOpen] = useState(defaultOpen);
	const open = openProp ?? listOpen;

	const shouldCloseOnSelect = closeOnSelect ?? mode === 'single';
	const {isReadOnly, isInteractive: interactive} = getFormControlState({
		disabled,
		readOnly,
	});
	const isMultiple = mode === 'multiple';
	const isComboboxTrigger = isTextTrigger || isMultiple;
	const resolvedWidthMode = widthMode ?? (isTextTrigger ? 'trigger' : 'trigger-fit');
	const resolvedNavigation = navigation ?? (isTextTrigger ? 'highlight' : undefined);
	const resolvedShowCheck = showCheck ?? !isTextTrigger;
	/** Иначе mousedown по панели/option уводит фокус с триггера → flash blur / light-dismiss. */
	const resolvedPreventMouseDown = preventOptionMouseDown ?? true;
	const keepTriggerFocusOnPanelMouseDown = resolvedPreventMouseDown
		? (event: MouseEvent) => {
			const target = event.target;
			/* Фильтр в панели (SearchField) должен получать фокус. */
			if (
				target instanceof Element
				&& target.closest('input, textarea, [contenteditable="true"]')
			) {
				return;
			}
			event.preventDefault();
		}
		: undefined;
	const highlightNavigation = resolvedNavigation === 'highlight';
	const highlightControlled = highlightedIndex !== undefined;
	const controlledDescendantId = highlightControlled && highlightedIndex >= 0
		? getListboxOptionDomId(listboxId, highlightedIndex)
		: undefined;
	const triggerAttrsRef = useRef<DropdownTriggerSlotProps | null>(null);
	const openFromTrigger = (target: HTMLElement) => {
		showPopover(popoverFromInvoker(target), target);
	};
	const handleOpenChange = (next: boolean) => {
		setListOpen(next);
		onOpenChange?.(next);
		if (!next && !isFilterControlled) {
			setFilterQueryState('');
			onFilterQueryChange?.('');
		}
	};

	const setFilterQuery = (query: string) => {
		setFilterQueryState(query);
		onFilterQueryChange?.(query);
	};

	const emitValue = (nextArray: string[]) => {
		const nextValue: string | string[] = mode === 'single'
			? (nextArray[0] ?? '')
			: nextArray;
		setRawValue(nextValue);
		(onChangeValue as ((value: string | string[]) => void) | undefined)?.(nextValue);
	};

	const clearValue = () => {
		if (!interactive) return;
		emitValue([]);
	};

	const selectOption = (optionValue: string) => {
		if (!interactive) return;

		let next: string[];
		if (mode === 'multiple') {
			next = valueArray.includes(optionValue)
				? valueArray.filter((item) => item !== optionValue)
				: [...valueArray, optionValue];
		} else if (mode === 'path') {
			const path = getListboxPath(options, optionValue).map((item) => item.value);
			next = path.length > 0 ? path : [optionValue];
		} else {
			next = [optionValue];
		}
		emitValue(next);
		if (shouldCloseOnSelect) popupRef.current?.hide();
	};

	const selectedOptions = resolveSelectedOptions(options, valueArray, mode !== 'path');

	const activeDescendantId = highlightNavigation && highlightControlled
		? controlledDescendantId
		: undefined;

	const handleComboboxKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
		triggerAttrsRef.current?.onKeyDown?.(event);
		if (event.defaultPrevented || !interactive) return;

		const panel = () => popoverFromInvoker(event.currentTarget);
		/* Input/div без UA aria-expanded: источник правды — :popover-open. */
		const expanded = Boolean(panel()?.matches(':popover-open'));
		const move = (step: HighlightStep) => {
			if (!expanded) showPopover(panel());
			listboxRef.current?.moveHighlight(step);
		};
		if (handleListHighlightKeyDown(event, {
			onNext: () => move('next'),
			onPrev: () => move('prev'),
			onFirst: () => move('first'),
			onLast: () => move('last'),
			includeHomeEnd: expanded,
		})) return;

		if (isKey(event, 'Enter') && expanded) {
			event.preventDefault();
			listboxRef.current?.selectHighlighted();
			if (shouldCloseOnSelect) hidePopover(panel());
			return;
		}

		if (isKey(event, 'Escape') && expanded) {
			event.preventDefault();
			hidePopover(panel());
		}
	};

	const selectedOption = selectedOptions[0];
	const hasValue = selectedOptions.length > 0;
	const valueText = mode === 'path'
		? (selectedOptions.length > 0
			? selectedOptions.map((option) => getListboxOptionText(option)).join(separator)
			: null)
		: mode === 'multiple'
			? (selectedOptions.length > 0
				? selectedOptions.map((option) => getListboxOptionText(option)).join(', ')
				: null)
			: (selectedOption
				? (typeof selectedOption.label === 'string'
					? selectedOption.label
					: getListboxOptionText(selectedOption))
				: null);
	const handleClear = () => {
		clearValue();
		onClear?.();
	};
	const handleTriggerKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		if (!interactive) return;
		if (highlightNavigation) {
			handleComboboxKeyDown(event);
			return;
		}
		triggerAttrsRef.current?.onKeyDown?.(event);
	};
	const preventTriggerClick = (event: MouseEvent<HTMLElement>) => {
		if (!interactive) event.preventDefault();
	};
	const {
		onPointerDown: triggerOnPointerDown,
		onClick: openFromClick,
		onFocus: triggerOnFocus,
		onKeyDown: triggerOnKeyDown,
	} = usePopoverFieldTrigger({
		interactive,
		openOnInteraction: isComboboxTrigger,
		onOpen: openFromTrigger,
		externalHandlers: {
			onPointerDown: inputOnPointerDown,
			onClick: inputOnClick,
			onFocus: mergedTriggerFocus,
			onKeyDown: inputOnKeyDown,
		},
		onClick: preventTriggerClick,
		onKeyDown: handleTriggerKeyDown,
	});
	const handleTriggerClick = (event: MouseEvent<HTMLElement>) => {
		openFromClick(event, interactive ? triggerAttrsRef.current?.onClick : undefined);
	};
	const filterPlaceholderText = filterPlaceholder ?? t('customSelect.filterPlaceholder');
	const defaultChildren = (
		<span className={selectField.triggerText}>
			{valueText ?? (
				<span className={selectField.placeholder}>
					{placeholder ?? label}
				</span>
			)}
		</span>
	);

	return (
		<Dropdown
			rootRef={rootRef}
			open={openProp}
			defaultOpen={openProp === undefined ? defaultOpen : false}
			popupRef={popupRef}
			onOpenChange={handleOpenChange}
			closeOnSelect={shouldCloseOnSelect}
			popupRole='none'
			triggerMode={isComboboxTrigger ? 'combobox' : 'toggle'}
			panelClassName={popupClassName}
			widthMode={resolvedWidthMode}
			align={align}
			mobileTitle={mobileTitle}
			mobileLeftControls={mobileLeftControls}
			mobileRightControls={mobileRightControls}
			panelScroll={panelScroll}
			boxProps={keepTriggerFocusOnPanelMouseDown
				? {onMouseDown: keepTriggerFocusOnPanelMouseDown}
				: undefined}
			trigger={(triggerAttrs: DropdownTriggerSlotProps, triggerRef) => {
				triggerAttrsRef.current = triggerAttrs;
				return (
					<TextField
						id={triggerId}
						label={label}
						labelPosition={labelPosition}
						size={size}
						width={width}
						colSpan={colSpan}
						error={error}
						description={description}
						highlighted={highlighted}
						disabled={disabled}
						readOnly={isReadOnly}
						prefix={prefix}
						postfix={(
							<>
								{postfix}
								<FieldBaseIcon>
									<IconChevronDown
										className={styles.arrow}
										data-readonly={isReadOnly ? '' : undefined}
										aria-hidden
									/>
								</FieldBaseIcon>
							</>
						)}
						onClear={onClear ? handleClear : undefined}
						clearLabel={clearLabel}
						hasValue={hasValue}
						role={isMultiple ? 'combobox' : undefined}
						tabIndex={isMultiple && !disabled ? 0 : undefined}
						aria-disabled={isMultiple ? (disabled || undefined) : undefined}
						aria-busy={loading || undefined}
						aria-controls={listboxId}
						aria-haspopup={popupRole}
						aria-label={ariaLabel}
						aria-labelledby={ariaLabelledBy}
						aria-activedescendant={activeDescendantId}
						aria-expanded={isComboboxTrigger ? open : triggerAttrs['aria-expanded']}
						popovertarget={triggerAttrs.popovertarget}
						popovertargetaction={triggerAttrs.popovertargetaction}
						{...inputRest}
						as={inputProps?.as ?? (isMultiple ? 'div' : 'button')}
						className={inputClassName ?? (isTextTrigger ? undefined : selectField.trigger)}
						wrapperClassName={inputWrapperClassName ?? cn(
							selectField.field,
							triggerAttrs.className,
							!isTextTrigger && width !== 'full' && selectField.fitContent,
							className,
						)}
						rootRef={inputRootRef}
						chromeRef={triggerRef}
						onPointerDown={triggerOnPointerDown}
						onClick={handleTriggerClick}
						onFocus={triggerOnFocus}
						onBlur={mergedTriggerBlur}
						onKeyDown={triggerOnKeyDown}
					>
						{inputChildren !== undefined
							? inputChildren
							: (isTextTrigger ? null : defaultChildren)}
					</TextField>
				);
			}}
		>
			<PopoverList
				controlRef={listboxRef}
				id={listboxId}
				className={isTextTrigger ? styles.compactList : undefined}
				aria-label={listAriaLabel}
				options={options}
				groups={groups}
				value={valueArray}
				multiple={mode === 'multiple'}
				showCheck={resolvedShowCheck}
				noOptionsText={noOptionsText}
				empty={empty}
				disabled={!interactive}
				navigation={resolvedNavigation}
				useVirtualizer={useVirtualizer}
				filterable={filterable && !isTextTrigger}
				filterQuery={filterQuery}
				onFilterQueryChange={setFilterQuery}
				filterPlaceholder={filterPlaceholderText}
				filterFn={filterFn}
				highlightedIndex={highlightNavigation ? highlightedIndex : undefined}
				onHighlightChange={highlightNavigation ? onHighlightChange : undefined}
				activeDescendantTargetId={highlightNavigation ? triggerId : undefined}
				preventOptionMouseDown={resolvedPreventMouseDown}
				onSelect={selectOption}
			/>
		</Dropdown>
	);
};
