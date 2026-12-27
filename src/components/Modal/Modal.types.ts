import type {
	ComponentPropsWithoutRef,
	ReactNode,
	Ref,
	RefObject,
} from 'react';
import type {ControlSize} from '../../types';
import type {LayoutFooterAlign} from '../Layout/Layout.types';

/** Выравнивание действий в `Modal.Footer`. */
export type ModalFooterAlign = LayoutFooterAlign;

/** Свойства корня `Modal`. */
export interface ModalRootProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title' | 'children'> {
	open: boolean;
	onOpenChange?: (open: boolean) => void;
	children: ReactNode;
	/**
	 * Ширина диалога: `sm` 440px, `md` 520px, `lg` 720px.
	 * Не шире окна браузера: 16px отступа с каждой стороны.
	 * @default 'md'
	 */
	size?: ControlSize;
	className?: string;
	/**
	 * Крестик в правом верхнем углу.
	 * @default true
	 */
	showClose?: boolean;
	'aria-labelledby'?: string;
	'aria-label'?: string;
	'aria-describedby'?: string;
	/** Поверхность диалога (`DialogLayout`). */
	rootRef?: Ref<HTMLElement>;
	/** Scrollport внутреннего `Layout`. */
	scrollRef?: Ref<HTMLElement>;
	/** Элемент, который получает фокус сразу после открытия. Без него и `autofocus` фокус получает контейнер диалога. */
	initialFocusRef?: RefObject<HTMLElement | null>;
}

/** Свойства шапки `Modal.Header`. */
export interface ModalHeaderProps extends Omit<ComponentPropsWithoutRef<'header'>, 'children'> {
	children?: ReactNode;
	/** Узел шапки. */
	rootRef?: Ref<HTMLElement>;
}

/** Свойства тела `Modal.Body`. */
export interface ModalBodyProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
	children?: ReactNode;
	/** Узел тела. */
	rootRef?: Ref<HTMLElement>;
}

/** Свойства футера `Modal.Footer`. */
export interface ModalFooterProps extends Omit<ComponentPropsWithoutRef<'footer'>, 'align' | 'children'> {
	children?: ReactNode;
	align?: ModalFooterAlign;
	/** Узел футера. */
	rootRef?: Ref<HTMLElement>;
}

/** Алиас свойств корня `Modal`. */
export type ModalProps = ModalRootProps;
