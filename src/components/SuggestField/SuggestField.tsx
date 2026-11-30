import type {SuggestFieldProps} from './SuggestField.types';
export type {
	SuggestFieldOption,
	SuggestFieldProps,
} from './SuggestField.types';

import {AutocompleteField} from '../AutocompleteField/AutocompleteField';

/**
 * Поле с подсказками: `Select` с печатным `TextField` (`inputProps`).
 * Ввод фильтрует список, значение — только из options. Freestyle — `AutocompleteField`.
 *
 * @component
 * @example
 * <SuggestField label="Город" options={cities} value={city} onChange={setCity} />
 */
export const SuggestField = (props: SuggestFieldProps) => (
	<AutocompleteField {...props} allowCustom={false} />
);
