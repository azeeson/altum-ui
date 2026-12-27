import {useMemo, type ChangeEvent, type KeyboardEvent, type MouseEvent} from 'react';
import type {MaskedFieldProps} from './MaskedField.types';
export type {MaskedFieldProps} from './MaskedField.types';

import {TextField, fieldOverlayClassName} from '../TextField/TextField';
import styles from './MaskedField.module.css';
import {cn} from '../../core/utils/cn';
import {
	NON_ALNUM,
	NON_DIGITS,
	compileMask,
	formatMask,
} from './MaskedField.utils';

export {
	getFormattedValue,
	getRemainingGuides,
	getStaticDigitsPrefix,
} from './MaskedField.utils';

/**
 * Текстовое поле с маской ввода: `9` — цифра, `A` — буква/цифра,
 * остальные символы — литералы; отображает форматированное значение.
 *
 * @component
 * @example
 * <MaskedField label="Телефон" mask="+7 (999) 999-99-99" value={phone} onChangeValue={setPhone} />
 */
export function MaskedField({
	mask,
	value,
	onChange,
	onChangeValue,
	onClear,
	clearLabel,
	onKeyDown,
	disabled,
	readOnly,
	mono = false,
	className,
	maskAsPlaceholder = false,
	placeholder: placeholderProp,
	onClick,
	inputRef,
	...props
}: MaskedFieldProps) {
	const locked = !!disabled || !!readOnly;
	const plan = useMemo(() => compileMask(mask), [mask]);
	const useMono = mono || plan.alnum;
	const storedDigits = value.replace(plan.alnum ? NON_ALNUM : NON_DIGITS, '');
	const display = storedDigits ? formatMask(storedDigits, plan) : '';
	const guides = plan.guide.slice(display.length);

	const commit = (
		input: HTMLInputElement,
		digits: string,
		caret: number,
		formatted = formatMask(digits, plan),
	) => {
		onChangeValue(digits);
		input.value = digits ? formatted : '';
		input.setSelectionRange(caret, caret);
	};

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		if (locked) return;
		onChange?.(event);
		const input = event.target;
		const start = input.selectionStart || 0;
		const raw = input.value;
		let clean = raw.replace(plan.alnum ? NON_ALNUM : NON_DIGITS, '');
		if (plan.prefix && clean.startsWith(plan.prefix)) {
			clean = clean.slice(plan.prefix.length);
		}
		const digits = clean.slice(0, plan.slots);
		const formatted = formatMask(digits, plan);
		commit(input, digits, start >= raw.length - 1 ? formatted.length : start, formatted);
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		onKeyDown?.(event);
		if (locked || event.defaultPrevented) return;
		const input = event.currentTarget;
		const start = input.selectionStart;
		const end = input.selectionEnd;
		if (start === null || start !== end) return;

		const dir = event.key === 'Backspace' ? -1 : event.key === 'Delete' ? 1 : 0;
		if (!dir || (dir < 0 && start === 0) || (dir > 0 && start >= mask.length)) return;

		// Один проход: Backspace — последняя цифра слева, Delete — первая справа.
		// Каретка правее маски слот не находит (как обход с индексом за концом строки).
		let slot = -1;
		let seen = 0;
		if (!(dir < 0 && start > mask.length)) {
			for (let index = 0; index < mask.length; index += 1) {
				if (mask[index] !== '9' && mask[index] !== 'A') continue;
				if (dir < 0 ? index < start : index >= start) {
					slot = seen;
					if (dir > 0) break;
				}
				seen += 1;
			}
		}
		if (dir < 0) event.preventDefault();
		if (slot < 0) return;
		if (dir > 0) event.preventDefault();

		const next = storedDigits.slice(0, slot) + storedDigits.slice(slot + 1);
		commit(input, next, formatMask(next.slice(0, slot), plan).length);
	};

	const handleClick = (event: MouseEvent<HTMLInputElement>) => {
		onClick?.(event);
		if (event.defaultPrevented) return;
		const input = event.currentTarget;
		if (input.selectionStart !== null && input.selectionStart > display.length) {
			input.setSelectionRange(display.length, display.length);
		}
	};

	const handleClear = () => {
		onChangeValue('');
		onClear?.();
	};

	return (
		<TextField
			{...props}
			inputRef={inputRef}
			type='text'
			value={display}
			disabled={disabled}
			readOnly={readOnly}
			onChange={handleChange}
			onKeyDown={handleKeyDown}
			onClick={handleClick}
			placeholder={maskAsPlaceholder ? plan.guide : placeholderProp}
			onClear={onClear ? handleClear : undefined}
			clearLabel={clearLabel}
			controlOverlay={guides.length > 0 ? (
				<div
					className={cn(fieldOverlayClassName, useMono && styles.mono)}
					aria-hidden='true'
					data-testid='masked-overlay'
				>
					<span className={styles.guide} data-fill={display}>
						{guides}
					</span>
				</div>
			) : null}
			className={cn(useMono && styles.mono, className)}
		/>
	);
}
