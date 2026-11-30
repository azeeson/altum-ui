import type {CommandPaletteProps} from './CommandPalette.types';
export type {
	CommandPaletteGroup,
	CommandPaletteItem,
	CommandPaletteProps,
} from './CommandPalette.types';

import {useCallback, useRef} from 'react';
import type {ActionListItem} from '../ActionList/ActionList.types';
import {ActionList} from '../ActionList/ActionList';
import {DialogLayout} from '../internal/DialogLayout/DialogLayout';
import {Text} from '../Text/Text';
import {cn} from '../../core/utils/cn';
import {useFallbackId} from '../../hooks/useFallbackId';
import {useLocale} from '../../locales/localeContext';
import styles from './CommandPalette.module.css';
import {ruSlice as ru_commandPalette} from '../../locales/slices/commandPalette.ru';

const localeFallback = {
	commandPalette: ru_commandPalette,
};

/**
 * Модальная палитра команд. Слой — `Overlay` (`variant="modal"`) внутри `DialogLayout`.
 * Поверхность — `DialogLayout`. Подпись — `Text`, ей же назван диалог.
 * Фильтр и список — `ActionList`.
 *
 * @component
 * @example
 * <CommandPalette
 *   open={open}
 *   onOpenChange={setOpen}
 *   items={[{id: 'open', label: 'Открыть', groupId: 'files'}]}
 *   groups={[{id: 'files', label: 'Файлы'}]}
 * />
 */
export function CommandPalette({
	open,
	onOpenChange,
	items,
	groups,
	title: titleProp,
	placeholder,
	emptyText,
	footer,
	onAction,
	className,
	id,
	style,
	rootRef,
	initialFocusRef,
	...rest
}: CommandPaletteProps) {
	const {t} = useLocale(localeFallback);
	const paletteId = useFallbackId(id);
	const titleId = `${paletteId}-title`;
	const title = titleProp ?? t('commandPalette.title');
	const filterLabel = placeholder ?? t('commandPalette.placeholder');
	const resolvedEmpty = emptyText ?? t('commandPalette.empty');
	const searchInputRef = useRef<HTMLInputElement>(null);

	const handleAction = useCallback((item: ActionListItem) => {
		onAction?.(item);
		onOpenChange(false);
	}, [onAction, onOpenChange]);

	return (
		<DialogLayout
			rootRef={rootRef}
			variant='floating'
			radius='lg'
			id={paletteId}
			className={cn(styles.panel, className)}
			style={style}
			{...rest}
			showClose={false}
			overlay={{
				open,
				onOpenChange,
				initialFocusRef: initialFocusRef ?? searchInputRef,
				'aria-labelledby': titleId,
			}}
		>
			<Text
				as='p'
				id={titleId}
				size='xs'
				weight='medium'
				color='muted'
				className={styles.title}
			>
				{title}
			</Text>
			<div className={styles.body}>
				<ActionList
					filterable
					filterInputRef={searchInputRef}
					items={items}
					groups={groups}
					onAction={handleAction}
					filterPlaceholder={filterLabel}
					emptyText={resolvedEmpty}
					aria-label={title}
				/>
			</div>
			{footer != null ? (
				<footer className={styles.footer}>
					{footer}
				</footer>
			) : null}
		</DialogLayout>
	);
}
