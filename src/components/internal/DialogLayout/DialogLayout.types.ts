import type {OverlayModalProps} from '../../Overlay/Overlay.types';
import type {BoxProps} from '../../Box/Box.types';

/**
 * Параметры модального слоя вокруг поверхности.
 * Открытие, `role`, `aria-*` и начальный фокус относятся к `<dialog>`.
 * Реф слоя сюда не входит: `rootRef` остаётся на поверхности.
 */
export type DialogLayoutOverlay = Pick<
	OverlayModalProps,
	| 'open'
	| 'onOpenChange'
	| 'initialFocusRef'
	| 'role'
	| 'aria-label'
	| 'aria-labelledby'
	| 'aria-describedby'
>;

/**
 * Поверхность диалога: `Box` и кнопка закрытия поверх содержимого.
 */
export interface DialogLayoutProps extends BoxProps {
	/**
	 * Закрытие по крестику. Без колбэка кнопка не рисуется.
	 */
	onClose?: () => void;
	/**
	 * Крестик в правом верхнем углу, поверх контента.
	 * @default true
	 */
	showClose?: boolean;
	/** Подпись крестика. По умолчанию — «Закрыть» из локали. */
	closeLabel?: string;
	/** Дополнительный класс крестика для позиционирования в конкретном диалоге. */
	closeClassName?: string;
	/**
	 * Слой `Overlay` (`variant="modal"`) и scrim вокруг поверхности.
	 * `aria-*` и `role` из этого объекта ставятся на `<dialog>`.
	 * `rootRef` по-прежнему указывает на поверхность.
	 * Если проп не передан, `DialogLayout` рисует только поверхность.
	 */
	overlay?: DialogLayoutOverlay;
}
