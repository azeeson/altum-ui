import {Menu} from '../Menu/Menu';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {IconDots3} from '../../icons/icons/IconDots3';
import {useLocale} from '../../locales/localeContext';
import type {TableRowActionsProps} from './Table.types';
import {tableRu as ru_table} from '../../locales/domains/data';

const localeFallback = {
	table: ru_table,
};

/** Меню действий одной строки; используется автоматически через `Table.rowActions`. @component */
export const TableRowActions = ({
	items,
	'aria-label': ariaLabel,
	className,
	rootRef,
	...rest
}: TableRowActionsProps) => {
	const {t} = useLocale(localeFallback);
	const label = ariaLabel ?? t('table.rowActions');
	return (
		<Menu
			rootRef={rootRef}
			align='end'
			className={className}
			aria-label={label}
			{...rest}
			items={items}
			trigger={(props, ref) => (
				<ButtonIcon
					{...props}
					rootRef={ref}
					tone='neutral'
					appearance='ghost'
					size='sm'
					aria-label={label}
					icon={<IconDots3 size={16} />}
				/>
			)}
		/>
	);
};
