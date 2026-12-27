import {
	useCallback,
	useMemo,
	useRef,
	useState,
	type ChangeEvent,
	type ChangeEventHandler,
	type FocusEvent,
	type KeyboardEvent,
	type MouseEvent,
	type Ref,
} from 'react';
import {useControlledState} from '../../hooks/useControlledState';
import {getListboxDisplayValue, matchListboxOption} from '../../core/utils/listboxOptions';
import {isKey} from '../../core/utils/keyboard';
import {popoverFromInvoker, showPopover} from '../../core/utils/popover';
import type {SelectInputProps, SelectOption} from './Select.types';

type UseTextTriggerArgs = {
	options: SelectOption[];
	value?: string;
	defaultValue?: string;
	onChange?: ChangeEventHandler<HTMLInputElement>;
	onChangeValue?: (value: string) => void;
	/** `true` — значение может быть свободным текстом. */
	allowCustom?: boolean;
	placeholder?: string;
	name?: string;
	required?: boolean;
	inputRef?: Ref<HTMLInputElement>;
	onFocus?: (event: FocusEvent<HTMLInputElement>) => void;
	onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
	onClick?: (event: MouseEvent<HTMLInputElement>) => void;
	onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
};

/**
 * Печатный триггер для `Select`: текст, фильтр и `inputProps`.
 * Freestyle коммитит значение на каждый ввод; иначе — точный матч на blur.
 */
export function useTextTrigger({
	options,
	value: controlledValue,
	defaultValue = '',
	onChange,
	onChangeValue,
	allowCustom = false,
	placeholder,
	name,
	required,
	inputRef,
	onFocus,
	onBlur,
	onClick,
	onKeyDown,
}: UseTextTriggerArgs): {
	value: string;
	onChangeValue: (next: string | string[]) => void;
	filterQuery: string;
	inputProps: SelectInputProps;
} {
	const [value, setValue] = useControlledState(controlledValue, defaultValue);
	const [focused, setFocused] = useState(false);
	const display = getListboxDisplayValue(options, value);
	const [draftText, setDraftText] = useState(display);
	const text = focused ? draftText : display;
	const latest = useRef({
		options,
		value,
		display,
		onChange,
		onChangeValue,
		allowCustom,
		onFocus,
		onBlur,
		onClick,
		onKeyDown,
	});
	latest.current = {
		options,
		value,
		display,
		onChange,
		onChangeValue,
		allowCustom,
		onFocus,
		onBlur,
		onClick,
		onKeyDown,
	};

	const commit = useCallback((next: string, nextDraft?: string) => {
		setValue(next);
		latest.current.onChangeValue?.(next);
		setDraftText(nextDraft ?? getListboxDisplayValue(latest.current.options, next));
	}, [setValue]);
	const handleChange = useCallback((next: string | string[]) => {
		commit(typeof next === 'string' ? next : (next[0] ?? ''));
	}, [commit]);
	const handleInput = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		const nextText = event.target.value;
		latest.current.onChange?.(event);
		setFocused(true);
		if (latest.current.allowCustom) commit(nextText, nextText);
		else setDraftText(nextText);
		showPopover(popoverFromInvoker(event.currentTarget));
	}, [commit]);
	const handleFocus = useCallback((event: FocusEvent<HTMLInputElement>) => {
		latest.current.onFocus?.(event);
		setDraftText(latest.current.display);
		setFocused(true);
	}, []);
	const handleBlur = useCallback((event: FocusEvent<HTMLInputElement>) => {
		latest.current.onBlur?.(event);
		setFocused(false);
		if (latest.current.allowCustom) {
			setDraftText(getListboxDisplayValue(latest.current.options, latest.current.value));
			return;
		}
		const matched = matchListboxOption(latest.current.options, event.currentTarget.value);
		if (matched) commit(matched.value);
		else setDraftText(latest.current.display);
	}, [commit]);
	const handleClick = useCallback((event: MouseEvent<HTMLInputElement>) => {
		latest.current.onClick?.(event);
	}, []);
	const handleKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
		latest.current.onKeyDown?.(event);
		if (event.defaultPrevented) return;
		if (isKey(event, 'Escape')) setDraftText(latest.current.display);
	}, []);
	const inputProps = useMemo<SelectInputProps>(() => ({
		as: 'input',
		name,
		required,
		inputRef,
		placeholder,
		value: text,
		autoComplete: 'off',
		role: 'combobox',
		'aria-autocomplete': 'list',
		children: null,
		onChange: handleInput,
		onFocus: handleFocus,
		onBlur: handleBlur,
		onClick: handleClick,
		onKeyDown: handleKeyDown,
	}), [
		handleBlur,
		handleClick,
		handleFocus,
		handleInput,
		handleKeyDown,
		inputRef,
		name,
		placeholder,
		required,
		text,
	]);

	return {
		value,
		onChangeValue: handleChange,
		filterQuery: text,
		inputProps,
	};
}
