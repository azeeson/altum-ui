import {type ChangeEvent, type FocusEvent} from 'react';
import type {NumberFieldProps} from './NumberField.types';
export type {NumberFieldProps} from './NumberField.types';

import styles from './NumberField.module.css';
import {TextField, FieldBaseButton} from '../TextField/TextField';
import {IconMinus} from '../../icons/icons/IconMinus';
import {IconPlus} from '../../icons/icons/IconPlus';
import {clamp} from '../../core/utils/math';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {cn} from '../../core/utils/cn';
import {useLocale} from '../../locales/localeContext';
import {numberFieldRu as ru_numberField} from '../../locales/domains/forms';

const localeFallback = {
	numberField: ru_numberField,
};

/**
 * Числовое поле с кнопками ± и clamp по min/max.
 * Отдельного черновика строки нет: в `onChangeValue` уходит только число (`valueAsNumber`).
 *
 * @component
 * @example
 * <NumberField label="Количество" value={qty} min={1} max={99} onChangeValue={setQty} />
 */
export function NumberField({
	value,
	defaultValue,
	min,
	max,
	step = 1,
	onChange,
	onChangeValue,
	onClear,
	onBlur,
	clearLabel,
	postfix: iconEnd,
	disabled,
	readOnly,
	className,
	inputRef,
	...props
}: NumberFieldProps) {
	const {t} = useLocale(localeFallback);
	const isControlled = value !== undefined || defaultValue === undefined;
	const [fieldRef, composedInputRef] = useJoinedRef(inputRef);
	const locked = !!readOnly || !!disabled;
	const limit = (n: number) => clamp(n, min ?? -Infinity, max ?? Infinity);
	const currentVal = value ?? min ?? 0;
	const atMin = value !== undefined && min !== undefined && currentVal <= min;
	const atMax = value !== undefined && max !== undefined && currentVal >= max;

	const nudge = (dir: 1 | -1) => {
		const node = fieldRef.current;
		if (!node || locked || (dir > 0 ? atMax : atMin)) return;
		if (dir < 0) node.stepDown();
		else node.stepUp();
		const parsed = node.valueAsNumber;
		onChangeValue?.(Number.isNaN(parsed) ? undefined : parsed);
	};
	const decrement = () => nudge(-1);
	const increment = () => nudge(1);
	const clearValue = () => {
		onChangeValue?.(undefined);
		onClear?.();
	};

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		if (locked) return;
		onChange?.(event);
		const raw = event.target.value;
		if (raw === '') {
			onChangeValue?.(undefined);
			return;
		}
		const parsed = event.target.valueAsNumber;
		if (!Number.isNaN(parsed)) onChangeValue?.(limit(parsed));
	};

	const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
		if (!locked && value !== undefined) onChangeValue?.(limit(value));
		onBlur?.(event);
	};

	return (
		<TextField
			inputRef={composedInputRef}
			{...props}
			type='number'
			className={cn(styles.numberInput, className)}
			min={min}
			max={max}
			step={step}
			disabled={disabled}
			readOnly={readOnly}
			value={isControlled ? value ?? '' : undefined}
			defaultValue={isControlled ? undefined : defaultValue}
			onChange={handleChange}
			onBlur={handleBlur}
			onClear={onClear ? clearValue : undefined}
			clearLabel={clearLabel}
			postfix={readOnly ? iconEnd : (
				<>
					{iconEnd != null ? (
						<span className={styles.unit}>
							{iconEnd}
						</span>
					) : null}
					<FieldBaseButton
						aria-label={t('numberField.decrement')}
						disabled={disabled || atMin}
						onClick={decrement}
						icon={<IconMinus />}
					/>
					<FieldBaseButton
						aria-label={t('numberField.increment')}
						disabled={disabled || atMax}
						onClick={increment}
						icon={<IconPlus />}
					/>
				</>
			)}
		/>
	);
}
