import type {
	ConfirmDialogProps,
} from './ConfirmDialog.types';
export type {
	ConfirmDialogSecondaryAction,
	ConfirmDialogProps,
} from './ConfirmDialog.types';

import {useLayoutEffect, useRef} from 'react';
import {Button} from '../Button/Button';
import {Modal} from '../Modal/Modal';
import {useFallbackId} from '../../core/utils/useFallbackId';
import {useLocale} from '../../locales/localeContext';
import {confirmDialogRu as ru_confirmDialog} from '../../locales/domains/overlays';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {Flex} from '../Flex';
import {Text} from '../Text/Text';

const localeFallback = {
	confirmDialog: ru_confirmDialog,
};

/**
 * Модальное окно подтверждения критического или необратимого действия.
 * Обёртка над `Modal` с фиксированным props-API.
 * Начальный фокус — безопасная кнопка отмены; при переходе в `loading` с disabled кнопки — панель `Overlay`.
 * Для exit transition держите компонент смонтированным и закрывайте через `open={false}`.
 * Условный рендер при закрытии не поддерживается: он сразу удаляет native Top Layer.
 * `loading` блокирует действия, Escape и закрытие кликом по подложке.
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
	status,
	tone,
	confirmTone,
	confirmAppearance = 'solid',
	size = 'sm',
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
	const isDanger = (tone ?? status) === 'danger';
	const resolvedConfirmTone = confirmTone ?? (isDanger ? 'danger' : 'brand');
	const dialogId = useFallbackId(id);
	const cancelRef = useRef<HTMLButtonElement>(null);
	const [panelRef, composedRootRef] = useJoinedRef(rootRef);
	const wasLoadingRef = useRef(loading);
	const previousActiveElementRef = useRef<HTMLElement | null>(null);
	const titleId = `${dialogId}-title`;
	const messageId = `${dialogId}-message`;
	const handleDismiss = () => {
		if (loading) return;
		onOpenChange(false);
	};

	useLayoutEffect(() => {
		const panel = panelRef.current;
		if (!open || !panel) {
			previousActiveElementRef.current = null;
			return;
		}
		const {ownerDocument} = panel;
		const handleFocusIn = (event: FocusEvent) => {
			if (event.target instanceof HTMLElement) previousActiveElementRef.current = event.target;
		};
		const activeElement = ownerDocument.activeElement;
		previousActiveElementRef.current = activeElement instanceof HTMLElement ? activeElement : null;
		ownerDocument.addEventListener('focusin', handleFocusIn);
		return () => {
			ownerDocument.removeEventListener('focusin', handleFocusIn);
			previousActiveElementRef.current = null;
		};
	}, [open, panelRef]);

	useLayoutEffect(() => {
		const startedLoading = loading && !wasLoadingRef.current;
		wasLoadingRef.current = loading;
		if (!open || !startedLoading) return;
		const panel = panelRef.current;
		const activeElement = panel?.ownerDocument.activeElement;
		if (!panel || !(activeElement instanceof HTMLElement)) return;
		const previousActiveElement = previousActiveElementRef.current;
		const hasDisabledActiveElement = panel.contains(activeElement) && activeElement.matches(':disabled');
		const hasDisabledFocusResetToBody = activeElement === panel.ownerDocument.body
			&& previousActiveElement !== null
			&& panel.contains(previousActiveElement)
			&& previousActiveElement.matches(':disabled');
		if (!hasDisabledActiveElement && !hasDisabledFocusResetToBody) return;
		const overlayPanel = panel.parentElement;
		if (overlayPanel?.getAttribute('tabindex') !== '-1') return;
		overlayPanel.focus({preventScroll: true});
	}, [loading, open, panelRef]);

	return (
		<Modal
			rootRef={composedRootRef}
			open={open}
			size={size}
			onOpenChange={(next) => {
				if (!next) handleDismiss();
			}}
			initialFocusRef={cancelRef}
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
					weight='semibold'
					id={titleId}
				>
					{title}
				</Modal.Header.Title>
			</Modal.Header>
			<Modal.Body id={messageId}>
				<Text as='p' color='secondary'>
					{message}
				</Text>
			</Modal.Body>
			<Modal.Footer align={secondaryAction ? 'between' : 'end'}>
				{secondaryAction && (
					<Button
						tone={secondaryAction.tone ?? 'neutral'}
						appearance={secondaryAction.appearance ?? 'outline'}
						size='md'
						onClick={secondaryAction.onClick}
						disabled={loading || secondaryAction.disabled}
					>
						{secondaryAction.label}
					</Button>
				)}
				<Flex
					align='center'
					gap='sm'
					width='auto'
				>
					<Button
						rootRef={cancelRef}
						tone='neutral'
						appearance='outline'
						size='md'
						onClick={handleDismiss}
						disabled={loading}
					>
						{cancelLabel}
					</Button>
					<Button
						tone={resolvedConfirmTone}
						appearance={confirmAppearance}
						size='md'
						onClick={onConfirm}
						loading={loading}
					>
						{confirmLabel}
					</Button>
				</Flex>
			</Modal.Footer>
		</Modal>
	);
}
