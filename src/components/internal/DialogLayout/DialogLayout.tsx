import type {DialogLayoutProps} from './DialogLayout.types';
export type {DialogLayoutOverlay, DialogLayoutProps} from './DialogLayout.types';

import {Box} from '../../Box/Box';
import {Overlay} from '../../Overlay/Overlay';
import {CloseControl} from '../CloseControl/CloseControl';
import {cn} from '../../../core/utils/cn';
import styles from './DialogLayout.module.css';
import overlayScrim from '../../../styles/overlayScrim.module.css';

/**
 * Поверхность диалога: контент в `Box`, крестик в правом верхнем углу поверх него.
 * Кнопка вне потока и не сдвигает содержимое.
 * С пропом `overlay` поверхность лежит в `Overlay` (`variant="modal"`) со scrim.
 * Если пропа нет, это только поверхность — её можно вложить в чужой слой.
 * Внутренний узел — не экспорт библиотеки.
 *
 * @component
 * @example
 * <DialogLayout variant="floating" radius="lg" onClose={close}>
 *   <p>Текст доходит до правого края, крестик лежит сверху.</p>
 * </DialogLayout>
 */
export const DialogLayout = ({
	children,
	className,
	onClose,
	showClose = true,
	closeLabel,
	closeClassName,
	rootRef,
	overlay,
	...rest
}: DialogLayoutProps) => {
	const surface = (
		<Box
			{...rest}
			rootRef={rootRef}
			className={cn(styles.root, className)}
		>
			{children}
			{showClose && onClose != null && (
				<CloseControl
					className={cn(styles.close, closeClassName)}
					aria-label={closeLabel}
					onClick={onClose}
				/>
			)}
		</Box>
	);

	if (overlay == null) return surface;

	return (
		<Overlay
			variant='modal'
			open={overlay.open}
			onOpenChange={overlay.onOpenChange}
			initialFocusRef={overlay.initialFocusRef}
			hostClassName={overlayScrim.host}
			role={overlay.role}
			aria-labelledby={overlay['aria-labelledby']}
			aria-label={overlay['aria-label']}
			aria-describedby={overlay['aria-describedby']}
		>
			{surface}
		</Overlay>
	);
};
