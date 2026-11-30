import type {
	RadioProps,
	RadioGroupProps,
} from './Radio.types';
export type {
	RadioProps,
	RadioGroupProps,
} from './Radio.types';

import {useCallback, type ChangeEvent} from 'react';
import {ToggleControlBase} from '../../base/ToggleControlBase';
import {ToggleGroupBase} from '../../base/ToggleGroupBase';
import {useControlledStateWithCallback} from '../../hooks/useControlledState';
import {useFallbackId} from '../../hooks/useFallbackId';
import box from '../../styles/toggleBox.module.css';
import styles from './Radio.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Радиокнопка с подписью и поддержкой read-only без disabled-стиля.
 *
 * @component
 * @example
 * <Radio name="plan" label="Базовый" value="basic" checked={plan === 'basic'} onChange={selectPlan} />
 */
export const Radio = ({
	label,
	className,
	disabled,
	readOnly,
	size = 'md',
	labelSide = 'end',
	onChange,
	onCheckedChange,
	inputRef,
	labelProps,
	...props
}: RadioProps) => {
	return (
		<ToggleControlBase
			inputRef={inputRef}
			type='radio'
			size={size}
			labelSide={labelSide}
			readOnly={readOnly}
			disabled={disabled}
			className={cn(box.root, styles.root, className)}
			inputClassName={cn(box.input, styles.input)}
			boxClassName={cn(box.box, styles.box)}
			label={label}
			{...props}
			labelProps={labelProps}
			onChange={onChange}
			onCheckedChange={onCheckedChange}
		/>
	);
};

/**
 * Группа radio на `ToggleGroupBase` с общим `name` и roving focus.
 * `disabled` каскадом с `<fieldset>`; выбор — один `onChange` на корне группы.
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
	orientation = 'vertical',
	readOnly = false,
	disabled = false,
	size = 'md',
	labelSide = 'end',
	rootRef,
	className,
	...rest
}: RadioGroupProps) => {
	const groupName = useFallbackId(name || undefined);
	const [selectedValue, setValue] = useControlledStateWithCallback(
		value,
		defaultValue ?? '',
		onChange,
	);
	const handleChange = useCallback((event: ChangeEvent<HTMLFieldSetElement>) => {
		if (readOnly || disabled) return;
		const target = event.target;
		if (target instanceof HTMLInputElement && target.type === 'radio') {
			setValue(target.value);
		}
	}, [disabled, readOnly, setValue]);
	const handleMove = useCallback(() => {
		const target = document.activeElement;
		if (target instanceof HTMLInputElement && target.type === 'radio') {
			setValue(target.value);
		}
	}, [setValue]);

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
			className={className}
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
					labelSide={labelSide}
				/>
			))}
		</ToggleGroupBase>
	);
};
