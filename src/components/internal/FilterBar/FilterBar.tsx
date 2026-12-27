import type {ChangeEventHandler, KeyboardEventHandler, Ref} from 'react';
import {SearchField} from '../../SearchField/SearchField';
import filterInput from '../../../styles/filterInput.module.css';

export interface FilterBarProps {
	id: string;
	placeholder: string;
	value: string;
	role: 'combobox' | 'searchbox';
	controls: string;
	inputRef?: Ref<HTMLInputElement>;
	autoFocus?: boolean;
	onChange: ChangeEventHandler<HTMLInputElement>;
	onKeyDown: KeyboardEventHandler<HTMLInputElement>;
}

/**
 * Единая строка поиска для `ActionList`, `Select`, `CommandPalette` и других
 * списковых панелей. Визуальный контракт — `filterInput.module.css`.
 */
export function FilterBar({
	id,
	placeholder,
	value,
	role,
	controls,
	inputRef,
	autoFocus = false,
	onChange,
	onKeyDown,
}: FilterBarProps) {
	return (
		<SearchField
			id={id}
			inputRef={inputRef}
			wrapperClassName={filterInput.filter}
			size='sm'
			keepPlaceholder
			aria-label={placeholder}
			placeholder={placeholder}
			value={value}
			autoComplete='off'
			role={role}
			aria-expanded={role === 'combobox' ? true : undefined}
			aria-controls={controls}
			aria-autocomplete='list'
			autoFocus={autoFocus}
			data-popup-autofocus=''
			onChange={onChange}
			onKeyDown={onKeyDown}
		/>
	);
}
