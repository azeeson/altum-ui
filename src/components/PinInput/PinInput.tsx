import type {PinInputProps} from './PinInput.types';
export type {PinInputProps} from './PinInput.types';
import {
	useCallback,
	useMemo,
	useRef,
	type ChangeEvent,
	type ClipboardEvent,
	type FocusEvent,
	type KeyboardEvent,
} from 'react';
import styles from './PinInput.module.css';
import {cn} from '../../core/utils/cn';
import {useLocale} from '../../locales/localeContext';
import {TextField} from '../TextField/TextField';
import {FieldLabel} from '../FieldLabel/FieldLabel';
import {FormMessage} from '../FormMessage/FormMessage';
import {useFallbackId} from '../../hooks/useFallbackId';
import {useControlledState} from '../../hooks/useControlledState';
import {ariaIds} from '../../core/utils/bundle';
import {resolveFieldMessages} from '../../core/utils/fieldMessage';
import {ruSlice as ru_pinInput} from '../../locales/slices/pinInput.ru';

const localeFallback = {pinInput: ru_pinInput};
const clean = (raw: string, n: number, num: boolean) => (num ? raw.replace(/\D/g, '') : raw.replace(/\s/g, '')).slice(0, n);
const indexFromTarget = (target: EventTarget | null) => {
	const element = target instanceof HTMLElement
		? target.closest<HTMLElement>('[data-index][data-field-control]')
		: null;
	const index = element ? Number(element.dataset.index) : NaN;
	return Number.isInteger(index) ? index : null;
};

/** PIN / OTP на `TextField`. @component */
export function PinInput({
	length = 6, size = 'md', value: controlled, defaultValue = '', onChange, onComplete, numeric = true,
	disabled = false, masked = false, autoFocus = false, 'aria-label': ariaLabel, className, style, error,
	label, description, name, width = 'full', rootRef, ...rest
}: PinInputProps) {
	const {t} = useLocale(localeFallback);
	const id = useFallbackId().replace(/:/g, '');
	const [storedValue, setValue] = useControlledState(
		controlled,
		clean(defaultValue, length, numeric),
	);
	const value = clean(storedValue, length, numeric);
	const chars = useMemo(() => Array.from({length}, (_, i) => value[i] ?? ''), [length, value]);
	const groupRef = useRef<HTMLDivElement>(null);
	const focus = useCallback((index: number) => {
		const clamped = Math.max(0, Math.min(length - 1, index));
		const input = groupRef.current
			?.querySelectorAll<HTMLInputElement>('[data-field-control]')[clamped];
		input?.focus();
		input?.select();
	}, [length]);
	const commit = useCallback((next: string) => {
		const cleaned = clean(next, length, numeric);
		setValue(cleaned);
		onChange?.(cleaned);
		if (cleaned.length === length) onComplete?.(cleaned);
	}, [
		length,
		numeric,
		onChange,
		onComplete,
		setValue
	]);
	const {
		hasError,
		isDescriptionText,
		errorId,
		descriptionId,
	} = resolveFieldMessages(id, {
		error,
		description
	});

	const handleChange = useCallback((event: ChangeEvent<HTMLDivElement>) => {
		const index = indexFromTarget(event.target);
		if (index == null || !(event.target instanceof HTMLInputElement) || disabled) return;
		const incoming = clean(event.target.value, length, numeric);
		if (!incoming) {
			const next = chars.slice();
			next[index] = '';
			commit(next.join(''));
			return;
		}
		if (incoming.length > 1) {
			commit((value.slice(0, index) + incoming).slice(0, length));
			focus(Math.min(length - 1, index + incoming.length));
			return;
		}
		const next = chars.slice();
		next[index] = incoming;
		commit(next.join(''));
		if (index < length - 1) focus(index + 1);
	}, [
		chars,
		commit,
		disabled,
		focus,
		length,
		numeric,
		value
	]);

	const handleKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
		const index = indexFromTarget(event.target);
		if (index == null || disabled) return;
		if (event.key === 'Backspace') {
			event.preventDefault();
			if (chars[index]) {
				const next = chars.slice();
				next[index] = '';
				commit(next.join(''));
			} else if (index > 0) {
				const next = chars.slice();
				next[index - 1] = '';
				commit(next.join(''));
				focus(index - 1);
			}
		} else if (event.key === 'Delete' && chars[index]) {
			event.preventDefault();
			const next = chars.slice();
			next[index] = '';
			commit(next.join(''));
		} else if (event.key === 'Home' || event.key === 'End') {
			event.preventDefault();
			focus(event.key === 'Home' ? 0 : length - 1);
		} else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
			event.preventDefault();
			focus(index + (event.key === 'ArrowLeft' ? -1 : 1));
		}
	}, [
		chars,
		commit,
		disabled,
		focus,
		length
	]);

	const handlePaste = useCallback((event: ClipboardEvent<HTMLDivElement>) => {
		const index = indexFromTarget(event.target);
		if (index == null) return;
		event.preventDefault();
		const pasted = clean(event.clipboardData.getData('text'), length, numeric);
		if (!pasted) return;
		commit((value.slice(0, index) + pasted).slice(0, length));
		focus(Math.min(length - 1, index + pasted.length));
	}, [
		commit,
		focus,
		length,
		numeric,
		value
	]);

	const handleFocus = useCallback((event: FocusEvent<HTMLDivElement>) => {
		if (event.target instanceof HTMLInputElement && indexFromTarget(event.target) != null) {
			event.target.select();
		}
	}, []);

	const cells = (
		<div
			ref={groupRef}
			className={styles.group}
			role='group'
			id={id}
			aria-label={label ? undefined : (ariaLabel ?? t('pinInput.ariaLabel'))}
			aria-invalid={hasError || undefined}
			aria-describedby={ariaIds(errorId, descriptionId)}
			onChange={handleChange}
			onKeyDown={handleKeyDown}
			onPaste={handlePaste}
			onFocus={handleFocus}
		>
			{chars.map((char, i) => (
				<TextField
					key={i}
					id={i === 0 ? `${id}-0` : undefined}
					wrapperClassName={styles.cell}
					className={styles.cellInput}
					size={size}
					type='text'
					inputMode={numeric ? 'numeric' : 'text'}
					name={i === 0 ? name : undefined}
					data-index={i}
					autoComplete={i === 0 ? 'one-time-code' : 'off'}
					maxLength={1}
					value={char}
					disabled={disabled}
					error={hasError || undefined}
					aria-label={t('pinInput.digit', {index: i + 1})}
					autoFocus={autoFocus && i === 0}
					data-masked={masked ? '' : undefined}
				/>
			))}
		</div>
	);

	return (
		<div
			{...rest}
			ref={rootRef}
			className={cn(styles.root, className)}
			style={style}
			data-width={width !== 'full' ? width : undefined}
			data-error={hasError ? '' : undefined}
		>
			{label ? (
				<FieldLabel
					label={label}
					htmlFor={`${id}-0`}
					size={size}
				>
					{cells}
				</FieldLabel>
			) : cells}
			{isDescriptionText && !hasError ? (
				<FormMessage id={descriptionId}>
					{description}
				</FormMessage>
			) : null}
			{typeof error === 'string' ? (
				<FormMessage variant='error' id={errorId}>
					{error}
				</FormMessage>
			) : null}
			{!isDescriptionText ? description : null}
		</div>
	);
}
