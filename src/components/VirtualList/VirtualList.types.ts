import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	MutableRefObject,
	Ref,
} from 'react';

export type VirtualListAlign = 'start' | 'center' | 'end' | 'auto';

export interface VirtualListRenderItemInfo<T> {
	item: T;
	index: number;
	/** Позиционирование ячейки — класс `.item` (`position: relative`). */
	style?: React.CSSProperties;
}

/** Видимый диапазон индексов (без overscan) — для a11y «показано N из M». */
export interface VirtualListRange {
	start: number;
	/** `-1`, если список пуст */
	end: number;
	count: number;
}

export type ScrollTarget = HTMLElement | Window;

export interface VirtualListHandle {
	scrollToIndex: (index: number, options?: {align?: VirtualListAlign}) => void;
	scrollToOffset: (offset: number) => void;
	getScrollElement: () => ScrollTarget | null;
}

export interface VirtualListProps<T> extends Omit<
	ComponentPropsWithoutRef<'div'>,
	'children' | 'onScroll' | 'ref'
> {
	items: T[];
	/**
	 * Оценка высоты строки до измерения (число или по индексу).
	 * Смонтированные строки уточняются через ResizeObserver; распорка и окно
	 * пересчитываются из измеренных размеров.
	 */
	estimateSize?: number | ((index: number) => number);
	overscan?: number;
	/**
	 * Высота собственного вьюпорта.
	 * Не нужна при `useWindowScroll` / `scrollElement`.
	 * Без неё и без внешнего скролла хук берёт scrollport ближайшего `Layout`.
	 */
	height?: number | string;
	gap?: number;
	getItemKey?: (item: T, index: number) => string | number;
	renderItem: (info: VirtualListRenderItemInfo<T>) => React.ReactNode;
	onScroll?: (event: Event | React.UIEvent<HTMLDivElement>) => void;
	/** Видимый диапазон при смене окна, не на каждый пиксель `scrollTop`. */
	onRangeChange?: (range: VirtualListRange) => void;
	/**
	 * Внешний scroll-контейнер (workspace). Список не создаёт свой overflow.
	 * Можно передать element или ref.
	 */
	scrollElement?: HTMLElement | null | React.RefObject<HTMLElement | null>;
	/** Виртуализация относительно window / document scrolling. */
	useWindowScroll?: boolean;
	/**
	 * Оборачивать каждую ячейку в `div.item` (`role="listitem"`).
	 * `false` — `renderItem` возвращает узел сам (например `<tr>` для Table).
	 * @default true
	 */
	itemWrapper?: boolean;
	/** Показывать Skeleton вместо строк. @default false */
	loading?: boolean;
	/** Число строк Skeleton при `loading`. @default 5 */
	loadingRows?: number;
	/** Узел пустого состояния вместо строк. По умолчанию — `EmptyState`. */
	empty?: React.ReactNode;
	/** Imperative API: `scrollToIndex`, `scrollToOffset`, `getScrollElement`. */
	controlRef?: MutableRefObject<VirtualListHandle | null>;
	/** Корень списка. */
	rootRef?: Ref<HTMLDivElement>;
}
