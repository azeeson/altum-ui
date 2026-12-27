import type {
	CheckboxProps,
	CheckboxGroupProps,
} from './Checkbox.types';
export type {
	LabelSide,
	CheckboxMode,
	CheckboxProps,
	CheckboxGroupProps,
} from './Checkbox.types';

import {useEffect, useRef, type ChangeEvent} from 'react';
import {ToggleControlBase} from '../../base/ToggleControlBase';
import {CheckMark} from '../internal/CheckMark/CheckMark';
import {ToggleGroupBase} from '../../base/ToggleGroupBase';
import {useControlledStateWithCallback} from '../../hooks/useControlledState';
import box from '../../styles/toggleBox.module.css';
import focusRing from '../../styles/focusRing.module.css';
import styles from './Checkbox.module.css';
import {cn} from '../../core/utils/cn';
import {useJoinedRef} from '../../hooks/useJoinedRef';

/**
 * Чекбокс: `size`, `error`, `labelSide`, `indeterminate`,
 * `mode` (`default` | `task`), `labelVisibility` (`visible` | `hidden`).
 *
 * @component
 * @example
 * <Checkbox label="Выбрать всё" indeterminate checked={false} onChangeValue={setAll} />
 * <Checkbox labelVisibility="hidden" aria-label="Выполнено" mode="task" checked={done} onChangeValue={setDone} />
 */
export const Checkbox = ({
	label,
	labelVisibility = 'visible',
	className,
	disabled,
	readOnly,
	size = 'md',
	error,
	labelSide = 'end',
	indeterminate = false,
	mode = 'default',
	align: alignProp,
	checked,
	onChange,
	onChangeValue,
	'aria-label': ariaLabel,
	'aria-labelledby': ariaLabelledBy,
	rootRef,
	inputRef,
	...props
}: CheckboxProps) => {
	const isTask = mode === 'task';
	const hideLabel = labelVisibility === 'hidden';
	const warnedRef = useRef(false);
	const [localRef, composedInputRef] = useJoinedRef(inputRef);
	const missingName = hideLabel && !ariaLabel && !ariaLabelledBy;

	useEffect(() => {
		if (localRef.current) localRef.current.indeterminate = indeterminate;
	}, [indeterminate, localRef]);

	useEffect(() => {
		if (process.env.NODE_ENV === 'production') return;
		if (missingName && !warnedRef.current) {
			warnedRef.current = true;
			console.warn(
				'[Checkbox] labelVisibility="hidden" требует aria-label или aria-labelledby.',
			);
		}
		if (!missingName) warnedRef.current = false;
	}, [missingName]);

	return (
		<ToggleControlBase
			rootRef={rootRef}
			inputRef={composedInputRef}
			type='checkbox'
			size={size}
			error={error}
			align={alignProp ?? (isTask ? 'start' : 'center')}
			labelSide={labelSide}
			readOnly={readOnly}
			disabled={disabled}
			checked={checked}
			className={cn(box.root, styles.root, className)}
			inputClassName={cn(box.input, styles.input)}
			boxClassName={cn(box.box, focusRing.outline, styles.box)}
			label={label}
			labelHidden={hideLabel}
			boxContent={<CheckMark variant={indeterminate ? 'dash' : 'check'} className={styles.mark} />}
			{...props}
			labelProps={{
				'data-mode': mode !== 'default' ? mode : undefined,
				'data-indeterminate': indeterminate ? '' : undefined,
			}}
			aria-label={ariaLabel}
			aria-labelledby={ariaLabelledBy}
			aria-checked={indeterminate ? 'mixed' : checked}
			onChange={onChange}
			onChangeValue={onChangeValue}
		/>
	);
};

/**
 * Группа чекбоксов с общим value-массивом и roving focus (стрелки).
 *
 * @component
 * @example
 * <CheckboxGroup
 *   label="Каналы"
 *   options={[{label: 'Эл. почта', value: 'email'}]}
 *   defaultValue={['email']}
 * />
 */
export const CheckboxGroup = ({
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
	...rest
}: CheckboxGroupProps) => {
	const [selectedValue, setValue] = useControlledStateWithCallback(
		value,
		defaultValue ?? [],
		onChangeValue,
	);

	const handleChange = (event: ChangeEvent<HTMLFieldSetElement>) => {
		if (readOnly || disabled) return;
		const target = event.target;
		if (!(target instanceof HTMLInputElement)) return;
		onChange?.(event as unknown as ChangeEvent<HTMLInputElement>);
		const next = Array.from(
			event.currentTarget.querySelectorAll<HTMLInputElement>('input[type="checkbox"]:checked'),
			(input) => input.value,
		);
		setValue(next);
	};

	return (
		<ToggleGroupBase
			rootRef={rootRef}
			label={label}
			orientation={orientation}
			readOnly={readOnly}
			disabled={disabled}
			error={error}
			{...rest}
			onChange={handleChange}
		>
			{options.map((option) => (
				<Checkbox
					key={option.value}
					value={option.value}
					label={option.label}
					checked={selectedValue.includes(option.value)}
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
