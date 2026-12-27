import type {ComponentPropsWithoutRef, ReactNode, Ref} from 'react';
import type {AltumAppearance, AltumTone, Bleed} from '../../types';
import {type BoxAs} from '../Box/Box';

/**
 * Размер (`ItemSize`).
 */
export type ItemSize = 'sm' | 'md' | 'lg';

/**
 * Вариант media-слота (`ItemMediaVariant`).
 */
export type ItemMediaVariant = 'icon' | 'image' | 'avatar';

/** Семантический тон строки Altum v3.0. */
export type ItemTone = AltumTone;

/** Поверхность строки Altum v3.0. */
export type ItemAppearance = AltumAppearance;

/**
 * Свойства `Item`.
 */
export interface ItemProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
	/** Плотность строки. @default 'md' */
	size?: ItemSize;
	/** Семантический тон. @default 'neutral' */
	tone?: ItemTone;
	/** Поверхность строки. @default 'ghost' */
	appearance?: ItemAppearance;
	/**
	 * Интерактивная строка (hover / курсор).
	 * При `onClick` без `as` и без `role` корень рендерится как `<button type="button">`.
	 * Не вкладывайте кнопки в `actions` в этом режиме.
	 */
	interactive?: boolean;
	/**
	 * Optical Bleed Hover: hover-плашка выступает за ось контента.
	 * @default 'none'
	 */
	bleed?: Bleed;
	/**
	 * Перенос `title` и `description` на несколько строк.
	 * Без пропа длинный текст обрезается ellipsis.
	 * @default false
	 */
	wrap?: boolean;
	/**
	 * Явный разделитель снизу строки.
	 * @default false
	 */
	divider?: boolean;
	/**
	 * HTML-тег поверхности.
	 * @default `onClick` + `interactive` → `'button'`, иначе `'div'`
	 */
	as?: BoxAs;
	media?: ReactNode;
	/** Внешний вид media. @default 'icon' */
	mediaVariant?: ItemMediaVariant;
	mediaClassName?: string;
	title?: ReactNode;
	titleClassName?: string;
	description?: ReactNode;
	descriptionClassName?: string;
	/** Класс колонки title / description. */
	bodyClassName?: string;
	actions?: ReactNode;
	actionsClassName?: string;
	/** DOM-узел строки. */
	rootRef?: Ref<HTMLElement>;
}
