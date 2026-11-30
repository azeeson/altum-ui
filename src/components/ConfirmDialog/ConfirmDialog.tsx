import type {
	ConfirmDialogProps,
} from './ConfirmDialog.types';
export type {
	ConfirmDialogSecondaryAction,
	ConfirmDialogProps,
} from './ConfirmDialog.types';

import {useCallback} from 'react';
import {Button} from '../Button/Button';
import {Modal} from '../Modal/Modal';
import {Inline} from '../Layout';
import {useFallbackId} from '../../hooks/useFallbackId';
import {useLocale} from '../../locales/localeContext';
import {ruSlice as ru_confirmDialog} from '../../locales/slices/confirmDialog.ru';

const localeFallback = {
	confirmDialog: ru_confirmDialog,
};

/**
 * Модальное окно подтверждения критического или необратимого действия.
 * Обёртка над `Modal` с фиксированным props-API.
 *
 * @component
 * @example
 * <ConfirmDialog
 *   open={open}
 *   title="Удалить проект?"
 *   message="Данные нельзя будет восстановить."
 *   status="danger"
 *   onConfirm={handleDelete}
 *   onOpenChange={setOpen}
 * />
 */
export function ConfirmDialog({
	open,
	title,
	message,
	confirmLabel: confirmLabelProp,
	cancelLabel: cancelLabelProp,
	status = 'default',
	size = 'md',
	secondaryAction,
	onConfirm,
	onOpenChange,
	loading = false,
	className,
	id,
	rootRef,
	...rest
}: ConfirmDialogProps) {
	const {t} = useLocale(localeFallback);
	const confirmLabel = confirmLabelProp ?? t('confirmDialog.confirm');
	const cancelLabel = cancelLabelProp ?? t('confirmDialog.cancel');
	const dialogId = useFallbackId(id);
	const titleId = `${dialogId}-title`;
	const messageId = `${dialogId}-message`;
	const handleDismiss = useCallback(() => {
		if (loading) return;
		onOpenChange(false);
	}, [loading, onOpenChange]);

	return (
		<Modal
			rootRef={rootRef}
			open={open}
			size={size}
			onOpenChange={onOpenChange}
			aria-labelledby={titleId}
			aria-describedby={messageId}
			className={className}
			id={dialogId}
			{...rest}
			showClose={false}
		>
			<Modal.Header>
				<Modal.Header.Title
					level={4}
					id={titleId}
				>
					{title}
				</Modal.Header.Title>
			</Modal.Header>
			<Modal.Body id={messageId}>
				{message}
			</Modal.Body>
			<Modal.Footer align={secondaryAction ? 'between' : 'end'}>
				{secondaryAction && (
					<Button
						variant={secondaryAction.variant ?? 'secondary'}
						size='md'
						onClick={secondaryAction.onClick}
						disabled={loading || secondaryAction.disabled}
					>
						{secondaryAction.label}
					</Button>
				)}
				<Inline gap='sm' width='auto'>
					<Button
						variant='secondary'
						size='md'
						onClick={handleDismiss}
						disabled={loading}
					>
						{cancelLabel}
					</Button>
					<Button
						variant={status === 'danger' ? 'danger' : 'primary'}
						size='md'
						onClick={onConfirm}
						loading={loading}
					>
						{confirmLabel}
					</Button>
				</Inline>
			</Modal.Footer>
		</Modal>
	);
}
