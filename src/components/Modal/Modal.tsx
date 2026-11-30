import type {
	ModalBodyProps,
	ModalFooterProps,
	ModalHeaderProps,
	ModalRootProps,
} from './Modal.types';
export type {
	ModalFooterAlign,
	ModalRootProps,
	ModalHeaderProps,
	ModalBodyProps,
	ModalFooterProps,
	ModalProps,
} from './Modal.types';

import {useCallback} from 'react';
import {cn} from '../../core/utils/cn';
import {useLocale} from '../../locales/localeContext';
import {ruSlice as ru_modal} from '../../locales/slices/modal.ru';
import {DialogLayout} from '../internal/DialogLayout/DialogLayout';
import {Header} from '../Header/Header';
import {Layout} from '../Layout/Layout';
import styles from './Modal.module.css';

const localeFallback = {
	modal: ru_modal,
};

const ModalHeader = ({
	rootRef,
	children,
	...props
}: ModalHeaderProps) => (
	<Layout.Header
		rootRef={rootRef}
		variant='primary'
		sticky
		{...props}
	>
		<Header>
			{children}
		</Header>
	</Layout.Header>
);

const ModalBody = ({className, rootRef, ...props}: ModalBodyProps) => (
	<Layout.Content
		rootRef={rootRef}
		{...props}
		className={cn(styles.body, className)}
	/>
);

const ModalFooter = ({align = 'end', rootRef, ...props}: ModalFooterProps) => (
	<Layout.Footer
		rootRef={rootRef}
		variant='primary'
		sticky
		align={align}
		{...props}
	/>
);

const ModalRoot = ({
	open,
	onOpenChange,
	children,
	size = 'md',
	className,
	'aria-labelledby': ariaLabelledBy,
	'aria-label': ariaLabel,
	'aria-describedby': ariaDescribedBy,
	rootRef,
	initialFocusRef,
	...rest
}: ModalRootProps) => {
	const {t} = useLocale(localeFallback);
	const close = useCallback(() => onOpenChange(false), [onOpenChange]);

	return (
		<DialogLayout
			rootRef={rootRef}
			{...rest}
			variant='floating'
			radius='lg'
			className={cn(styles.modalContent, className)}
			data-size={size !== 'md' ? size : undefined}
			onClose={close}
			overlay={{
				open,
				onOpenChange,
				initialFocusRef,
				'aria-labelledby': ariaLabel ? undefined : ariaLabelledBy,
				'aria-label': ariaLabel ?? (ariaLabelledBy ? undefined : t('modal.ariaLabel')),
				'aria-describedby': ariaDescribedBy,
			}}
		>
			<Layout padding='md' gap='lg'>
				{children}
			</Layout>
		</DialogLayout>
	);
};

/**
 * Модальное окно на базе `Overlay` (`variant="modal"`).
 * Корень — `DialogLayout`, шапка — `Header` внутри `Layout.Header`, тело и футер — `Layout`.
 *
 * @component
 * @example
 * <Modal open={open} onOpenChange={setOpen}>
 *   <Modal.Header>
 *     <Modal.Header.Title level={3}>Заголовок</Modal.Header.Title>
 *   </Modal.Header>
 *   <Modal.Body>…</Modal.Body>
 *   <Modal.Footer>
 *     <Button onClick={() => setOpen(false)}>ОК</Button>
 *   </Modal.Footer>
 * </Modal>
 */
export const Modal = Object.assign(ModalRoot, {
	Header: Object.assign(ModalHeader, {
		Title: Header.Title,
		Subtitle: Header.Subtitle,
		Tabs: Header.Tabs,
	}),
	Body: ModalBody,
	Footer: ModalFooter,
});
