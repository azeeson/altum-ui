import type {
	RadioProps,
	RadioGroupProps,
} from './Radio.types';
export type {
	RadioProps,
	RadioGroupProps,
} from './Radio.types';

import type {ChangeEvent} from 'react';
import {ToggleControlBase} from '../../base/ToggleControlBase';
import {ToggleGroupBase} from '../../base/ToggleGroupBase';
import {useControlledStateWithCallback} from '../../hooks/useControlledState';
import {useFallbackId} from '../../core/utils/useFallbackId';
import box from '../../styles/toggleBox.module.css';
import focusRing from '../../styles/focusRing.module.css';
import gridSpan from '../../styles/gridSpan.module.css';
import styles from './Radio.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Радиокнопка с подписью, `error` и read-only без disabled-стиля.
 *
 * @component
 * @example
 * <Radio name="plan" label="Базовый" value="basic" checked={plan === 'basic'} onChangeValue={selectPlan} />
 */
export const Radio = ({
	label,
	className,
	disabled,
	readOnly,
	size = 'md',
	error,
	labelSide = 'end',
	onChange,
	onChangeValue,
	rootRef,
	inputRef,
	labelProps,
	...props
}: RadioProps) => {
	return (
		<ToggleControlBase
			rootRef={rootRef}
			inputRef={inputRef}
			type='radio'
			size={size}
			error={error}
			labelSide={labelSide}
			readOnly={readOnly}
			disabled={disabled}
			className={cn(box.root, styles.root, className)}
			inputClassName={cn(box.input, styles.input)}
			boxClassName={cn(box.box, focusRing.outline, styles.box)}
			label={label}
			{...props}
			labelProps={labelProps}
			onChange={onChange}
			onChangeValue={onChangeValue}
		/>
	);
};

/**
 * Группа radio на `ToggleGroupBase` с общим `name` и roving focus.
 * `disabled` каскадом с `<fieldset>`; выбор — один `onChangeValue` на корне группы.
 *
 * @component
 * @example
 * <RadioGroup
 *   name="plan"
 *   label="Тариф"
 *   options={[{label: 'Базовый', value: 'basic'}, {label: 'Pro', value: 'pro'}]}
 *   defaultValue="basic"
 * />
 */
export const RadioGroup = ({
	name,
	label,
	options,
	value,
	defaultValue,
	onChange,
	onChangeValue,
	orientation = 'vertical',
	readOnly = false,
	disabled = false,
	size = 'md',
	error,
	labelSide = 'end',
	rootRef,
	className,
	colSpan,
	...rest
}: RadioGroupProps) => {
	const groupName = useFallbackId(name || undefined);
	const [selectedValue, setValue] = useControlledStateWithCallback(
		value,
		defaultValue ?? '',
		onChangeValue,
	);
	const handleChange = (event: ChangeEvent<HTMLFieldSetElement>) => {
		if (readOnly || disabled) return;
		const target = event.target;
		if (target instanceof HTMLInputElement && target.type === 'radio') {
			onChange?.(event as unknown as ChangeEvent<HTMLInputElement>);
			setValue(target.value);
		}
	};
	const handleMove = () => {
		const target = document.activeElement;
		if (target instanceof HTMLInputElement && target.type === 'radio') {
			setValue(target.value);
		}
	};

	return (
		<ToggleGroupBase
			{...rest}
			rootRef={rootRef}
			label={label}
			role='radiogroup'
			aria-label={label ? undefined : rest['aria-label']}
			aria-orientation={orientation}
			aria-readonly={readOnly || undefined}
			orientation={orientation}
			readOnly={readOnly}
			disabled={disabled}
			error={error}
			className={cn(gridSpan.span, className)}
			data-col-span={colSpan && colSpan !== 1 ? colSpan : undefined}
			onChange={handleChange}
			onMove={handleMove}
		>
			{options.map((option) => (
				<Radio
					key={option.value}
					name={groupName}
					value={option.value}
					label={option.label}
					checked={selectedValue === option.value}
					disabled={disabled || option.disabled}
					readOnly={readOnly}
					size={size}
					error={Boolean(error) || undefined}
					labelSide={labelSide}
				/>
			))}
		</ToggleGroupBase>
	);
};
