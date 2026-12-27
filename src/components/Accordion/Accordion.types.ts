import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';
import type {Bleed} from '../../types';

/**
 * Вариант оформления контейнера.
 */
export type AccordionVariant = 'bordered' | 'flush';

/** Плоский элемент `Accordion` → `Accordion.Item`. */
export interface AccordionItemData {
	value: string;
	title: React.ReactNode;
	/** Семантический уровень заголовка внутри `<summary>`. @default 3 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	children?: React.ReactNode;
	disabled?: boolean;
	/** Optical Bleed Hover заголовка. @default 'none' */
	bleed?: Bleed;
}

/**
 * Свойства `Accordion` (Root).
 * Открытие секций — нативное состояние `<details>` от `defaultOpenIds`.
 * Снаружи `open` нет: дальше секцию переключает `<summary>`.
 * Плоский `items` и compound `Accordion.Item` можно смешивать.
 */
export interface AccordionProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
	/** Compound-секции (`Accordion.Item`); можно смешивать с `items`. */
	children?: React.ReactNode;
	/** Плоский список секций → `Accordion.Item`. */
	items?: AccordionItemData[];
	/** Разрешить одновременное раскрытие нескольких секций. @default false */
	multiple?: boolean;
	/** @default 'flush' */
	variant?: AccordionVariant;
	/** Секции, открытые при первом показе. Дальше состояние управляется компонентом. */
	defaultOpenIds?: string[];
	/** Вызывается после изменения открытых секций. Аргумент — их id. */
	onOpenChange?: (ids: string[]) => void;
	/** DOM-узел корня. */
	rootRef?: Ref<HTMLDivElement>;
}

/**
 * Свойства `Accordion.Item`.
 */
export interface AccordionItemProps extends Omit<ComponentPropsWithoutRef<'details'>, 'title' | 'open' | 'name'> {
	/** Уникальный id секции (для `defaultOpenIds` / `onOpenChange`). */
	value: string;
	/** Заголовок секции. Рендерит триггер; `children` — содержимое панели. */
	title: React.ReactNode;
	/** Семантический уровень заголовка внутри `<summary>`. @default 3 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	disabled?: boolean;
	/** Optical Bleed Hover заголовка. @default 'none' */
	bleed?: Bleed;
	children?: React.ReactNode;
	/** DOM-узел секции. */
	rootRef?: Ref<HTMLDetailsElement>;
}
