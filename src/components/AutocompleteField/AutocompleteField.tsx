import type {AutocompleteFieldProps} from './AutocompleteField.types';
export type {
	AutocompleteFieldOption,
	AutocompleteFieldProps,
} from './AutocompleteField.types';

import {Select} from '../Select/Select';
import {Spinner} from '../Spinner/Spinner';
import {useTextTrigger} from '../Select/useTextTrigger';
import {useLocale} from '../../locales/localeContext';
import {useEffect, useState} from 'react';
import {suggestFieldRu as ru_suggestField} from '../../locales/domains/fields';

const localeFallback = {
	suggestField: ru_suggestField,
};

/**
 * Freestyle-комбобокс: `Select` с печатным `TextField` (`inputProps`).
 * Значение может быть свободным текстом или пунктом из options;
 * `allowCustom={false}` ограничивает выбор только options.
 *
 * @component
 * @example
 * <AutocompleteField label="Тег" options={tags} value={tag} onChangeValue={setTag} />
 */
export const AutocompleteField = ({
	options,
	value,
	defaultValue = '',
	onChange,
	onChangeValue,
	width = 'full',
	noOptionsText,
	label,
	placeholder,
	name,
	required,
	inputRef,
	onFocus,
	onBlur,
	onClick,
	onKeyDown,
	allowCustom = true,
	'aria-label': ariaLabel,
	postfix,
	...props
}: AutocompleteFieldProps) => {
	const {t} = useLocale(localeFallback);
	const [query, setQuery] = useState('');
	const text = useTextTrigger({
		options,
		value,
		defaultValue,
		onChange,
		onChangeValue,
		allowCustom,
		placeholder,
		name,
		required,
		inputRef,
		onFocus,
		onBlur,
		onClick,
		onKeyDown,
	});
	const liveQuery = text.filterQuery;
	useEffect(() => {
		const timer = window.setTimeout(() => setQuery(liveQuery), 200);
		return () => window.clearTimeout(timer);
	}, [liveQuery]);
	const searching = query !== liveQuery;

	return (
		<Select
			{...props}
			options={options}
			selectionMode='single'
			value={text.value}
			onChangeValue={text.onChangeValue}
			filterQuery={query}
			inputProps={text.inputProps}
			width={width}
			label={label}
			aria-label={ariaLabel}
			listAriaLabel={label ?? ariaLabel}
			mobileTitle={label ?? ariaLabel}
			noOptionsText={noOptionsText ?? t('suggestField.noOptions')}
			postfix={searching ? <Spinner size={16} /> : postfix}
		/>
	);
};
