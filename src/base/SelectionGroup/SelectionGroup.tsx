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
	type ComponentPropsWithoutRef,
	type KeyboardEvent,
	type MouseEvent,
	type Ref,
} from 'react';
import {uEvMerge} from '../../core/utils/bundle';
import {
	isSelectionSelected,
	SELECTION_SELECTED_ATTR,
	SELECTION_TOKEN_ATTR,
	SELECTION_VALUE_ATTR,
	selectionItemTabIndex,
} from './SelectionGroup.utils';
import {useSelectionRoot} from './useSelectionRoot';

/**
 * Headless-выбор `radio` (одно значение) или `checkbox` (несколько) по списку `options`.
 * Без `customRenderOption` пункты — нативные кнопки с `option.label`.
 * `as="fieldset"` — семантический корень с нативным каскадом `disabled`.
 * `disabled` группы выключает все пункты. `disabled` у пункта — только его.
 *
 * @component
 * @example
 * <SelectionGroup
 *   aria-label="Вид"
 *   options={[{ value: 'list', label: 'Список' }, { value: 'grid', label: 'Сетка' }]}
 *   value={view}
 *   onChangeValue={setView}
 * />
 */
export function SelectionGroup<T extends string | number = string>({
	options,
	type = 'radio',
	value: controlledValue,
	defaultValue,
	onChangeValue,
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
	as = 'div',
	rootRef,
	...rest
}: SelectionGroupProps<T>) {
	const selection = useSelectionRoot<T | readonly string[]>({
		type,
		value: controlledValue,
		defaultValue,
		onChangeValue: onChangeValue as ((next: T | readonly string[]) => void) | undefined,
		resolveValue: (_itemValue, itemToken) => {
			if (itemToken === null || !/^\d+$/.test(itemToken)) return undefined;
			return options[Number(itemToken)]?.value;
		},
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
	const items = options.map((option, index) => {
		const itemKey = `${option.value}-${index}`;
		const selected = isSelectionSelected(type, selection.value, option.value);
		const off = disabled || Boolean(option.disabled);
		const optionProps: SelectionOptionRenderProps = {
			id: option.id,
			role: itemRole ?? (type === 'checkbox' ? 'checkbox' : 'radio'),
			...(tab ? {'aria-selected': selected} : {'aria-checked': selected}),
			'aria-controls': option.controls,
			tabIndex: selectionItemTabIndex(type, selected, off, selection.isReadOnly),
			[SELECTION_VALUE_ATTR]: String(option.value),
			[SELECTION_TOKEN_ATTR]: String(index),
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
			<button
				key={itemKey}
				type='button'
				{...optionProps}
			>
				{option.label}
			</button>
		);
	});
	const body = (
		<>
			{children}
			{items}
		</>
	);
	const handleClick = uEvMerge<MouseEvent<HTMLDivElement>>(onClick, selection.onClick);
	const handleKeyDown = uEvMerge<KeyboardEvent<HTMLDivElement>>(onKeyDown, selection.onKeyDown);
	const rootProps = {
		...rest,
		...selection.dataProps,
		role: listRole,
		'aria-orientation': orientation,
		'aria-readonly': selection.isReadOnly || undefined,
		'aria-disabled': disabled || undefined,
		onClick: handleClick,
		onKeyDown: handleKeyDown,
	};

	if (as === 'fieldset') {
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
		>
			{body}
		</div>
	);
}
