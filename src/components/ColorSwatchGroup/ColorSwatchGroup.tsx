import type {
	ColorSwatchGroupProps,
} from './ColorSwatchGroup.types';
export type {
	ColorSwatchGroupProps,
} from './ColorSwatchGroup.types';

import {type CSSProperties} from 'react';
import styles from './ColorSwatchGroup.module.css';
import unstyled from '../../styles/unstyledControl.module.css';
import {cn} from '../../core/utils/cn';
import {useControlledStateWithCallback} from '../../hooks/useControlledState';
import {SelectionGroup, type SelectionGroupProps} from '../../base/SelectionGroup';
import {IconCheckmark} from '../../icons/icons/IconCheckmark';

/**
 * Группа цветовых swatch-кнопок для выбора одного значения из палитры.
 * Выбор — `SelectionGroup`, вид точки — `customRenderOption`.
 *
 * @component
 * @example
 * <ColorSwatchGroup colors={['#ef4444', '#22c55e']} value={color} onChangeValue={setColor} />
 */
export function ColorSwatchGroup({
	colors,
	value,
	onChangeValue,
	size = 'md',
	showCheckmark = true,
	label,
	'aria-label': ariaLabel,
	as = 'div',
	className,
	readOnly = false,
	disabled = false,
	rootRef,
	...rest
}: ColorSwatchGroupProps) {
	const [selectedValue, setSelectedValue] = useControlledStateWithCallback(value, '', onChangeValue);
	const options = colors.map((color) => ({
		value: color,
		label: color,
	}));
	const hasSelectedValue = colors.includes(selectedValue);

	const renderSwatch: NonNullable<SelectionGroupProps['customRenderOption']> = (option, {selected, optionProps}) => (
		<button
			type='button'
			{...optionProps}
			tabIndex={
				!hasSelectedValue && !disabled && !readOnly && optionProps['data-selection-token'] === '0'
					? 0
					: optionProps.tabIndex
			}
			aria-label={option.value}
			className={cn(unstyled.control, styles.swatch)}
			style={{'--altum-swatch-color': option.value} as CSSProperties}
		>
			{showCheckmark && selected ? (
				<IconCheckmark aria-hidden className={styles.checkmark} />
			) : null}
		</button>
	);

	return (
		<SelectionGroup
			{...rest}
			as={as}
			rootRef={rootRef}
			type='radio'
			aria-label={ariaLabel ?? label}
			className={cn(styles.group, className)}
			data-size={size !== 'md' ? size : undefined}
			disabled={disabled}
			readOnly={readOnly}
			options={options}
			value={selectedValue}
			onChangeValue={setSelectedValue}
			customRenderOption={renderSwatch}
		/>
	);
}
