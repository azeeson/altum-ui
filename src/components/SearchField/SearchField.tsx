import type {SearchFieldProps} from './SearchField.types';
export type {SearchFieldProps} from './SearchField.types';

import {FieldBaseIcon, TextField} from '../TextField/TextField';
import {IconSearch} from '../../icons/icons/IconSearch';

/**
 * Поле поиска с иконкой лупы. Без `label`/`aria-label` доступное имя берётся из `placeholder`;
 * для строгой a11y передавайте `label` или `aria-label`.
 *
 * @component
 * @example
 * <SearchField placeholder="Поиск" value={query} onChange={(e) => setQuery(e.target.value)} />
 */
export const SearchField = ({
	label,
	variant = 'subtle',
	'aria-label': ariaLabel,
	...props
}: SearchFieldProps) => (
	<TextField
		{...props}
		variant={variant}
		label={label}
		aria-label={ariaLabel ?? (label ? undefined : props.placeholder)}
		type='search'
		prefix={(
			<FieldBaseIcon>
				<IconSearch />
			</FieldBaseIcon>
		)}
	/>
);
