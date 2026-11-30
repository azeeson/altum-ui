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

import {useCallback, useEffect, useMemo, useRef, type ChangeEvent} from 'react';
import {ToggleControlBase} from '../../base/ToggleControlBase';
import {ToggleGroupBase} from '../../base/ToggleGroupBase';
import {useControlledStateWithCallback} from '../../hooks/useControlledState';
import box from '../../styles/toggleBox.module.css';
import styles from './Checkbox.module.css';
import {cn} from '../../core/utils/cn';
import {uRef} from '../../core/utils/bundle';

/**
 * Чекбокс: `size`, `labelSide`, `indeterminate`, `mode` (`default` | `task`),
 * `labelVisibility` (`visible` | `hidden`).
 *
 * @component
 * @example
 * <Checkbox label="Выбрать всё" indeterminate checked={false} onChange={...} />
 * <Checkbox labelVisibility="hidden" aria-label="Выполнено" mode="task" checked={done} onChange={...} />
 */
export const Checkbox = ({
	label,
	labelVisibility = 'visible',
	className,
	disabled,
	readOnly,
	size = 'md',
	labelSide = 'end',
	indeterminate = false,
	mode = 'default',
	align: alignProp,
	checked,
	onChange,
	onCheckedChange,
	'aria-label': ariaLabel,
	'aria-labelledby': ariaLabelledBy,
	inputRef,
	...props
}: CheckboxProps) => {
	const isTask = mode === 'task';
	const hideLabel = labelVisibility === 'hidden';
	const warnedRef = useRef(false);
	const localRef = useRef<HTMLInputElement>(null);
	const composedInputRef = useMemo(() => uRef(inputRef, localRef), [inputRef]);
	const missingName = hideLabel && !ariaLabel && !ariaLabelledBy;

	useEffect(() => {
		if (localRef.current) localRef.current.indeterminate = indeterminate;
	}, [indeterminate]);

	if (process.env.NODE_ENV !== 'production') {
		if (missingName && !warnedRef.current) {
			warnedRef.current = true;
			console.warn(
				'[Checkbox] labelVisibility="hidden" требует aria-label или aria-labelledby.',
			);
		}
		if (!missingName) warnedRef.current = false;
	}

	return (
		<ToggleControlBase
			inputRef={composedInputRef}
			type='checkbox'
			size={size}
			align={alignProp ?? (isTask ? 'start' : 'center')}
			labelSide={labelSide}
			readOnly={readOnly}
			disabled={disabled}
			checked={checked}
			className={cn(box.root, styles.root, className)}
			inputClassName={cn(box.input, styles.input)}
			boxClassName={cn(box.box, styles.box)}
			label={label}
			labelHidden={hideLabel}
			{...props}
			labelProps={{
				'data-mode': mode !== 'default' ? mode : undefined,
				'data-indeterminate': indeterminate ? '' : undefined,
			}}
			aria-label={ariaLabel}
			aria-labelledby={ariaLabelledBy}
			aria-checked={indeterminate ? 'mixed' : checked}
			onChange={onChange}
			onCheckedChange={onCheckedChange}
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
	orientation = 'vertical',
	readOnly = false,
	disabled = false,
	size = 'md',
	labelSide = 'end',
	rootRef,
	...rest
}: CheckboxGroupProps) => {
	const [selectedValue, setValue] = useControlledStateWithCallback(
		value,
		defaultValue ?? [],
		onChange,
	);

	const handleChange = useCallback((event: ChangeEvent<HTMLFieldSetElement>) => {
		if (readOnly || disabled) return;
		const target = event.target;
		if (!(target instanceof HTMLInputElement)) return;
		const next = Array.from(
			event.currentTarget.querySelectorAll<HTMLInputElement>('input[type="checkbox"]:checked'),
			(input) => input.value,
		);
		setValue(next);
	}, [disabled, readOnly, setValue]);

	return (
		<ToggleGroupBase
			rootRef={rootRef}
			label={label}
			orientation={orientation}
			readOnly={readOnly}
			disabled={disabled}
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
					labelSide={labelSide}
				/>
			))}
		</ToggleGroupBase>
	);
};
