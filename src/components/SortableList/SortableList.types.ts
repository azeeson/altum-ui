import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';
import type {UseVirtualizerHook} from '../../hooks/useVirtualizer';

/**
 * Публичный тип `SortableItem` — дефолтная форма записи со строковым `content`.
 */
export interface SortableItem {
	id: string;
	content: React.ReactNode;
}

/**
 * Вариант оформления строки.
 * `plain` — без border/bg/padding (для `Item`, `SwipeToAction` и кастомного контента).
 */
export type SortableListVariant = 'default' | 'plain';

/**
 * Свойства `SortableList`.
 * @template T - Элемент списка; достаточно поля `id`.
 */
export interface SortableListProps<T extends {id: string} = SortableItem> extends Omit<
	ComponentPropsWithoutRef<'div'>,
	'children'
> {
	items: T[];
	onOrderChange: (newItems: T[]) => void;
	/**
	 * Рендер произвольного контента строки.
	 * Если не задан — используется `(item as SortableItem).content`.
	 */
	renderItem?: (item: T, index: number) => React.ReactNode;
	/**
	 * `plain` — без chrome строки, чтобы вкладывать `Item` / `SwipeToAction`.
	 * @default 'default'
	 */
	variant?: SortableListVariant;
	/**
	 * Перестановка без указателя: Alt+↑/↓ на handle,
	 * опционально кнопки вверх/вниз.
	 * @default true
	 */
	keyboardReorder?: boolean;
	/** Кнопки вверх/↓ рядом с drag-handle. @default false */
	showMoveButtons?: boolean;
	/**
	 * Показывать drag-handle. `false` + `showMoveButtons` — только степперы.
	 * @default true
	 */
	showDragHandle?: boolean;
	/**
	 * `true` — drag только за handle (отведённое место); контент и action-кнопки кликабельны.
	 * `false` — схватить можно за всю строку, кроме интерактивных элементов и `[data-no-drag]`: они не начинают drag.
	 * @default true
	 */
	handleOnly?: boolean;
	/**
	 * Оценка высоты строки, пока ResizeObserver не измерил ячейку.
	 * @default 56
	 */
	estimateSize?: number;
	/**
	 * Виртуализация длинного списка. Хук из `altum/hooks`.
	 * Без пропа рендерятся все строки. На время drag окно снимается.
	 */
	useVirtualizer?: UseVirtualizerHook;
	/**
	 * Высота scroll-хоста, когда передан `useVirtualizer`.
	 * @default 360
	 */
	height?: number | string;
	/** DOM-узел списка. */
	rootRef?: Ref<HTMLDivElement>;
}
