import type React from 'react';
import type {Ref} from 'react';
import type {Bleed} from '../../types';

/** Общее состояние Sidebar и внешнего MobileTrigger. */
export interface SidebarProviderProps {
	children: React.ReactNode;
	value?: string;
	defaultValue?: string;
	onChangeValue?: (id: string) => void;
	collapsed?: boolean;
	defaultCollapsed?: boolean;
	onCollapsedChange?: (collapsed: boolean) => void;
	mobileDrawer?: boolean;
	mobileOpen?: boolean;
	onMobileOpenChange?: (open: boolean) => void;
	/** Порог мобильного режима в пикселях. @default 768 */
	mobileBreakpoint?: number;
	'aria-label'?: string;
}

/**
 * Свойства корневого контейнера Sidebar.
 */
export interface SidebarProps extends
	Omit<React.ComponentPropsWithoutRef<'aside'>, 'children' | 'onChange' | 'defaultValue' | 'aria-label'>,
	Omit<SidebarProviderProps, 'children'> {
	children: React.ReactNode;
	/** Доковая колонка. Копия в мобильной шторке ссылку не получает. */
	rootRef?: Ref<HTMLElement>;
}

/** Свойства слота `Sidebar.Header`. */
export interface SidebarHeaderProps extends React.HTMLAttributes<HTMLElement> {
	children?: React.ReactNode;
	/** Узел шапки. */
	rootRef?: Ref<HTMLElement>;
}

/** Свойства слота `Sidebar.Title`. */
export interface SidebarTitleProps extends React.HTMLAttributes<HTMLSpanElement> {
	children: React.ReactNode;
	/** Узел заголовка. */
	rootRef?: Ref<HTMLSpanElement>;
}

/** Свойства слота `Sidebar.Content`. */
export interface SidebarContentProps extends React.HTMLAttributes<HTMLElement> {
	children: React.ReactNode;
	/** Узел меню. */
	rootRef?: Ref<HTMLElement>;
}

/** Свойства слота `Sidebar.Group`. */
export interface SidebarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
	children: React.ReactNode;
	/** Узел группы. */
	rootRef?: Ref<HTMLDivElement>;
}

/** Свойства слота `Sidebar.GroupLabel`. */
export interface SidebarGroupLabelProps extends React.HTMLAttributes<HTMLDivElement> {
	children: React.ReactNode;
	/** Узел подписи группы. */
	rootRef?: Ref<HTMLDivElement>;
}

/** Свойства пункта навигации `Sidebar.Item`. */
export interface SidebarItemProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'type' | 'onClick'> {
	value: string;
	/** SVG из набора (`currentColor`). Не emoji — ломает вес и цвет ряда. */
	icon?: React.ReactNode;
	badge?: React.ReactNode;
	badgeDot?: boolean;
	/** Optical Bleed Hover пункта. @default 'md' */
	bleed?: Bleed;
	/** Ссылка пункта: при `href` корень становится `<a>`. */
	href?: string;
	/** Полиморфный корень; по умолчанию `<button>` или `<a>` при `href`. */
	as?: React.ElementType;
	onClick?: React.MouseEventHandler<HTMLElement>;
	children: React.ReactNode;
	/** Кнопка пункта. */
	rootRef?: Ref<HTMLElement>;
}

/** Свойства слота `Sidebar.Footer`. */
export interface SidebarFooterProps extends React.HTMLAttributes<HTMLElement> {
	children: React.ReactNode;
	/** Узел подвала. */
	rootRef?: Ref<HTMLElement>;
}

/** Свойства кнопки, открывающей drawer на мобиле. */
export interface SidebarMobileTriggerProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
	label?: string;
	/** Кнопка открытия меню. */
	rootRef?: Ref<HTMLButtonElement>;
}
