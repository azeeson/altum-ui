import type {PopconfirmProps} from './Popconfirm.types';
export type {PopconfirmProps} from './Popconfirm.types';

import {useId, useState} from 'react';
import {Popover} from '../Popover/Popover';
import {Button} from '../Button/Button';
import {Text} from '../Text/Text';
import {useLocale} from '../../locales/localeContext';
import {popconfirmRu as ru_popconfirm} from '../../locales/domains/actions';
import styles from './Popconfirm.module.css';
import {Flex} from '../Flex';

const localeFallback = {
	popconfirm: ru_popconfirm,
};

/**
 * Подтверждение действия в поповере: вопрос, отмена и подтверждение.
 * Не модалка: фокус не запирается, закрытие — клик снаружи или Escape.
 *
 * @component
 * @example
 * <Popconfirm
 *   title="Удалить файл?"
 *   onConfirm={remove}
 *   status="danger"
 *   trigger={(props, ref) => (
 *     <Button {...props} rootRef={ref} variant="danger">Удалить</Button>
 *   )}
 * />
 */
export function Popconfirm({
	trigger,
	title,
	description,
	confirmLabel,
	cancelLabel,
	status,
	tone,
	onConfirm,
	onCancel,
	open,
	defaultOpen = false,
	onOpenChange,
	side = 'top',
	align = 'center',
	loading = false,
	disabled = false,
	rootRef,
	className,
	'aria-label': ariaLabel,
}: PopconfirmProps) {
	const {t} = useLocale(localeFallback);
	const titleId = useId();
	const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
	const isDanger = (tone ?? status) === 'danger';
	const controlled = open !== undefined;
	const isOpen = controlled ? open : uncontrolledOpen;
	const changeOpen = (next: boolean) => {
		if (!controlled) setUncontrolledOpen(next);
		onOpenChange?.(next);
	};
	const close = () => changeOpen(false);
	const confirm = () => {
		onConfirm?.();
		close();
	};
	const cancel = () => {
		onCancel?.();
		close();
	};

	return (
		<Popover
			trigger={trigger}
			open={isOpen}
			onOpenChange={changeOpen}
			side={side}
			align={align}
			widthMode='content'
			disabled={disabled}
			role='alertdialog'
			aria-label={ariaLabel ?? (title == null ? t('popconfirm.ariaLabel') : undefined)}
			aria-labelledby={title != null && ariaLabel === undefined ? titleId : undefined}
			className={className}
			rootRef={rootRef}
		>
			<Flex
				direction='column'
				gap='sm'
				className={styles.content}
			>
				{title != null ? (
					<Text id={titleId} weight='medium'>
						{title}
					</Text>
				) : null}
				{description != null ? (
					<Text size='sm' color='secondary'>
						{description}
					</Text>
				) : null}
				<Flex
					direction='row'
					gap='sm'
					align='center'
					className={styles.actions}
				>
					<Button
						tone='neutral'
						appearance='outline'
						size='sm'
						onClick={cancel}
					>
						{cancelLabel ?? t('popconfirm.cancel')}
					</Button>
					<Button
						tone={isDanger ? 'danger' : 'brand'}
						size='sm'
						loading={loading}
						onClick={confirm}
					>
						{confirmLabel ?? t('popconfirm.ok')}
					</Button>
				</Flex>
			</Flex>
		</Popover>
	);
}
