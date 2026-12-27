import type {ComponentPropsWithoutRef, ElementType, ReactNode, Ref} from 'react';

/**
 * Корень layout-узла.
 * Союз рефов нужен, потому что `Ref<HTMLDivElement>` не присваивается `Ref<HTMLElement>`.
 */
type LayoutNodeRef = Ref<HTMLElement>
	| Ref<HTMLDivElement>
	| Ref<HTMLSpanElement>
	| Ref<HTMLUListElement>
	| Ref<HTMLOListElement>
	| Ref<HTMLLIElement>;

/** Шаг `padding` у `Layout`: `sm` 12px, `md` 20px, `lg` 28px. `gap` — 12 / 16 / 24. */
export type LayoutSpacing = 'sm' | 'md' | 'lg';

/** Заливка липкой шапки или подвала после сдвига скролла. */
export type LayoutChromeVariant = 'primary' | 'tinted' | 'secondary';

export interface LayoutRootProps extends ComponentPropsWithoutRef<'div'> {
	children?: ReactNode;
	/** DOM-узел корня. */
	rootRef?: LayoutNodeRef;
	/** Реф на scrollport корня — тот же узел, что в `LayoutScrollContext`. */
	scrollRef?: Ref<HTMLElement>;
	as?: ElementType;
	/** Отступ панели. На секциях, не на scrollport — при скролле контент не вылезает к краям. */
	padding?: LayoutSpacing;
	/** Промежуток между секциями. Половина — нижнее поле шапки и верхнее поле подвала, вторая половина — зазор. */
	gap?: LayoutSpacing;
}

export interface LayoutHeaderProps extends ComponentPropsWithoutRef<'header'> {
	children?: ReactNode;
	/** DOM-узел шапки. */
	rootRef?: LayoutNodeRef;
	/** Закрепить у верхнего края scrollport `Layout` (`position: sticky; top: 0`). Без пропа шапка уезжает со скроллом. */
	sticky?: boolean;
	/**
	 * Фон после сдвига скролла от верха. Без пропа шапка остаётся прозрачной.
	 * Действует только вместе с `sticky`.
	 */
	variant?: LayoutChromeVariant;
	as?: ElementType;
}

export interface LayoutContentProps extends ComponentPropsWithoutRef<'div'> {
	children?: ReactNode;
	/** DOM-узел середины. */
	rootRef?: LayoutNodeRef;
	as?: ElementType;
}

/** Выравнивание содержимого `Layout.Footer`. */
export type LayoutFooterAlign = 'start' | 'center' | 'end' | 'between';

export interface LayoutFooterProps extends Omit<ComponentPropsWithoutRef<'footer'>, 'align'> {
	children?: ReactNode;
	/** DOM-узел подвала. */
	rootRef?: LayoutNodeRef;
	/** Закрепить у нижнего края scrollport `Layout` (`position: sticky; bottom: 0`). Без пропа футер уезжает со скроллом. */
	sticky?: boolean;
	/**
	 * Фон, пока скролл не у нижнего края. Без пропа подвал остаётся прозрачным.
	 * Действует только вместе с `sticky`.
	 */
	variant?: LayoutChromeVariant;
	/**
	 * Выравнивание действий по главной оси.
	 * @default 'start'
	 */
	align?: LayoutFooterAlign;
	as?: ElementType;
}
