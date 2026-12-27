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

import type {TitleProps} from '../Title/Title.types';
import {
	type ComponentProps,
	createContext,
	useContext,
	useId,
	useLayoutEffect,
	useMemo,
	useState,
} from 'react';
import {cn} from '../../core/utils/cn';
import {useLocale} from '../../locales/localeContext';
import {modalRu as ru_modal} from '../../locales/domains/overlays';
import {DialogLayout} from '../internal/DialogLayout/DialogLayout';
import {Header} from '../Header/Header';
import {Layout} from '../Layout/Layout';
import styles from './Modal.module.css';

const localeFallback = {
	modal: ru_modal,
};

type ModalTitleContextValue = {
	fallbackId: string;
	onTitleId: (id: string | null) => void;
};

const ModalTitleContext = createContext<ModalTitleContextValue | null>(null);

function ModalHeaderTitle({
	id,
	size = 'md',
	className,
	...props
}: TitleProps) {
	const context = useContext(ModalTitleContext);
	const titleId = id ?? context?.fallbackId;
	useLayoutEffect(() => {
		if (!context || !titleId) return;
		context.onTitleId(titleId);
		return () => context.onTitleId(null);
	}, [context, titleId]);
	return (
		<Header.Title
			{...props}
			size={size}
			id={titleId}
			className={cn(styles.headerTitle, className)}
		/>
	);
}

const ModalHeader = ({
	rootRef,
	children,
	className,
	...props
}: ModalHeaderProps) => (
	<Layout.Header
		rootRef={rootRef}
		variant='primary'
		sticky
		className={cn(styles.header, className)}
		{...props}
	>
		<Header>
			{children}
		</Header>
	</Layout.Header>
);

const ModalHeaderSubtitle = ({
	size = 'sm',
	...props
}: ComponentProps<typeof Header.Subtitle>) => (
	<Header.Subtitle
		{...props}
		size={size}
	/>
);

const ModalBody = ({className, rootRef, ...props}: ModalBodyProps) => (
	<Layout.Content
		rootRef={rootRef}
		{...props}
		className={cn(styles.body, className)}
	/>
);

const ModalFooter = ({align = 'end', rootRef, className, ...props}: ModalFooterProps) => (
	<Layout.Footer
		rootRef={rootRef}
		variant='primary'
		sticky
		align={align}
		className={cn(styles.footer, className)}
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
	scrollRef,
	initialFocusRef,
	...rest
}: ModalRootProps) => {
	const {t} = useLocale(localeFallback);
	const autoTitleId = useId().replace(/:/g, '');
	const [discoveredTitleId, setDiscoveredTitleId] = useState<string | null>(null);
	const titleContextValue = useMemo(
		() => ({
			fallbackId: autoTitleId,
			onTitleId: (id: string | null) => setDiscoveredTitleId(id),
		}),
		[autoTitleId],
	);
	const labelledBy = ariaLabel ? undefined : (ariaLabelledBy ?? discoveredTitleId ?? undefined);
	const label = ariaLabel ?? (labelledBy ? undefined : t('modal.ariaLabel'));
	const handleOpenChange = (next: boolean) => {
		onOpenChange?.(next);
	};
	const close = () => handleOpenChange(false);

	return (
		<ModalTitleContext.Provider value={titleContextValue}>
			<DialogLayout
				rootRef={rootRef}
				{...rest}
				variant='floating'
				radius='lg'
				className={cn(styles.modalContent, className)}
				data-size={size !== 'md' ? size : undefined}
				closeClassName={styles.modalClose}
				onClose={close}
				overlay={{
					open,
					onOpenChange: handleOpenChange,
					initialFocusRef,
					'aria-labelledby': labelledBy,
					'aria-label': label,
					'aria-describedby': ariaDescribedBy,
				}}
			>
				<Layout
					scrollRef={scrollRef}
				>
					{children}
				</Layout>
			</DialogLayout>
		</ModalTitleContext.Provider>
	);
};

/**
 * Модальное окно на базе `Overlay` (`variant="modal"`).
 * Корень — `DialogLayout`, шапка — `Header` внутри `Layout.Header`, тело и футер — `Layout`.
 * `Modal.Header.Title` задаёт имя диалога через `aria-labelledby`. Без заголовка остаётся `aria-label`.
 * `initialFocusRef` задаёт начальный фокус; без него и React `autoFocus` фокус получает безопасный контейнер.
 * Содержимое modal перемонтируется после `showModal` при каждом открытии, поэтому стандартный React `autoFocus`
 * работает без обёрток; локальное состояние содержимого сбрасывается. При закрытии содержимое остаётся для exit transition.
 * Для exit transition держите компонент смонтированным и закрывайте через `open={false}`.
 * Условный `{open && <Modal>}` удаляет Top Layer сразу и не поддерживается для анимированного закрытия.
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
		Title: ModalHeaderTitle,
		Subtitle: ModalHeaderSubtitle,
		Tabs: Header.Tabs,
	}),
	Body: ModalBody,
	Footer: ModalFooter,
});
