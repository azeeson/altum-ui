import type {
	SelectionGroupProps,
	SelectionGroupRadioProps,
	SelectionOption,
	SelectionOptionRenderProps,
} from './SelectionGroup.types';
export type {
	SelectionType,
	SelectionOption,
	SelectionOptionRenderProps,
	SelectionOptionRenderState,
	SelectionGroupOrientation,
	SelectionGroupRootAs,
	SelectionGroupRadioProps,
	SelectionGroupCheckboxProps,
	SelectionGroupProps,
} from './SelectionGroup.types';

import {
	Fragment,
	useMemo,
	type ComponentPropsWithoutRef,
	type KeyboardEvent,
	type MouseEvent,
	type Ref,
} from 'react';
import {Button} from '../../components/Button/Button';
import {ButtonGroup} from '../../components/ButtonGroup/ButtonGroup';
import {cn} from '../../core/utils/cn';
import {uEvMerge} from '../../core/utils/bundle';
import styles from './SelectionGroup.module.css';
import {
	isSelectionSelected,
	SELECTION_SELECTED_ATTR,
	SELECTION_TOKEN_ATTR,
	SELECTION_VALUE_ATTR,
	selectionItemTabIndex,
} from './SelectionGroup.utils';
import {useSelectionRoot} from './useSelectionRoot';

function nextSelectionOptionKey(
	value: string | number,
	occurrences: Map<string | number, number>,
): string {
	const occurrence = occurrences.get(value) ?? 0;
	occurrences.set(value, occurrence + 1);
	const valueKey = typeof value === 'string' ? `s${value.length}:${value}` : `n${String(value)}`;
	return `${valueKey}:${occurrence}`;
}

function resolveSelectionValue<T extends string | number>(
	options: readonly SelectionOption<T>[],
	itemValue: string,
	itemToken: string | null,
): T | undefined {
	if (itemToken === null) return options.find((option) => option.value === itemValue)?.value;
	const occurrences = new Map<string | number, number>();
	for (const option of options) {
		if (nextSelectionOptionKey(option.value, occurrences) === itemToken) return option.value;
	}
	return undefined;
}

/**
 * Выбор `radio` (одно значение) или `checkbox` (несколько) по списку `options`.
 * Трек и кнопки — `ButtonGroup` и `Button`. Свой стиль только у выбранного пункта.
 * `customRenderOption` рисует пункт сам, без трека `ButtonGroup`.
 * `as="fieldset"` — семантический корень с нативным каскадом `disabled`.
 * `disabled` группы выключает все пункты. `disabled` у пункта — только его.
 *
 * @component
 * @example
 * <SelectionGroup
 *   aria-label="Вид"
 *   options={[{ value: 'list', label: 'Список' }, { value: 'grid', label: 'Сетка' }]}
 *   value={view}
 *   onChange={setView}
 * />
 */
export function SelectionGroup<T extends string | number = string>({
	options,
	type = 'radio',
	value: controlledValue,
	defaultValue,
	onChange,
	orientation = 'horizontal',
	disabled = false,
	readOnly = false,
	activateOnFocus = true,
	customRenderOption,
	itemRole,
	children,
	className,
	onClick,
	onKeyDown,
	role,
	variant,
	size,
	width,
	itemFit,
	as = 'div',
	rootRef,
	...rest
}: SelectionGroupProps<T>) {
	const selection = useSelectionRoot<T | readonly string[]>({
		type,
		value: controlledValue,
		defaultValue,
		onChange: onChange as ((next: T | readonly string[]) => void) | undefined,
		resolveValue: (itemValue, itemToken) => resolveSelectionValue(
			options as readonly SelectionOption<T>[],
			itemValue,
			itemToken,
		),
		disabled,
		readOnly,
		orientation,
		activateOnFocus,
	});
	const listRole = role ?? (
		itemRole === 'tab'
			? 'tablist'
			: type === 'checkbox'
				? 'group'
				: 'radiogroup'
	);

	const tab = itemRole === 'tab';
	const renderOption = customRenderOption as SelectionGroupRadioProps<T>['customRenderOption'];
	const occurrences = new Map<string | number, number>();
	const items = options.map((option) => {
		const itemKey = nextSelectionOptionKey(option.value, occurrences);
		const selected = isSelectionSelected(type, selection.value, option.value);
		const off = disabled || Boolean(option.disabled);
		const optionProps: SelectionOptionRenderProps = {
			id: option.id,
			role: itemRole ?? (type === 'checkbox' ? 'checkbox' : 'radio'),
			...(tab ? {'aria-selected': selected} : {'aria-checked': selected}),
			'aria-controls': option.controls,
			tabIndex: selectionItemTabIndex(type, selected, off, selection.isReadOnly),
			[SELECTION_VALUE_ATTR]: String(option.value),
			[SELECTION_TOKEN_ATTR]: itemKey,
			[SELECTION_SELECTED_ATTR]: selected ? '' : undefined,
			disabled: off ? true : undefined,
			'aria-disabled': off || selection.isReadOnly ? true : undefined,
		};
		if (renderOption) {
			return (
				<Fragment key={itemKey}>
					{renderOption(option as SelectionOption<T>, {
						selected,
						optionProps
					})}
				</Fragment>
			);
		}
		return (
			<Button
				key={itemKey}
				{...optionProps}
			>
				{option.label}
			</Button>
		);
	});
	const body = (
		<>
			{children}
			{items}
		</>
	);
	const handleClick = useMemo(
		() => uEvMerge<MouseEvent<HTMLDivElement>>(onClick, selection.onClick),
		[onClick, selection.onClick],
	);
	const handleKeyDown = useMemo(
		() => uEvMerge<KeyboardEvent<HTMLDivElement>>(onKeyDown, selection.onKeyDown),
		[onKeyDown, selection.onKeyDown],
	);
	const rootProps = {
		...rest,
		...selection.dataProps,
		role: listRole,
		'aria-orientation': orientation,
		'aria-readonly': selection.isReadOnly || undefined,
		onClick: handleClick,
		onKeyDown: handleKeyDown,
	};

	if (customRenderOption) {
		const useFieldset = as === 'fieldset';
		if (useFieldset) {
			return (
				<fieldset
					{...(rootProps as ComponentPropsWithoutRef<'fieldset'>)}
					ref={rootRef as Ref<HTMLFieldSetElement>}
					className={className}
					disabled={disabled || undefined}
				>
					{body}
				</fieldset>
			);
		}
		return (
			<div
				{...rootProps}
				ref={rootRef as Ref<HTMLDivElement>}
				className={className}
				aria-disabled={disabled || undefined}
			>
				{body}
			</div>
		);
	}

	return (
		<ButtonGroup
			{...rootProps}
			rootRef={rootRef as Ref<HTMLDivElement>}
			className={cn(styles.group, className)}
			variant={variant}
			size={size}
			width={width}
			itemFit={itemFit}
			orientation={orientation}
			disabled={disabled}
			readOnly={readOnly}
			focusable={false}
		>
			{body}
		</ButtonGroup>
	);
}
