import type {
	ButtonHTMLAttributes,
	ComponentPropsWithoutRef,
	ReactNode,
	Ref,
} from 'react';
import type {DropdownAlign} from '../Dropdown/Dropdown';
import type {ControlSize, GroupGap} from '../../types';

/**
 * Вид видимых (не в ⋯) действий.
 * - `icon` — только иконка (если иконки нет — лейбл);
 * - `icon-label` — иконка + лейбл (если иконки нет — только лейбл).
 * В выпадающем списке всегда иконка (если есть) + лейбл.
 */
export type OverflowDisplay = 'icon' | 'icon-label';

export type OverflowItemDomProps = Omit<
	ButtonHTMLAttributes<HTMLButtonElement>,
	'children' | 'onClick' | 'type' | 'color'
>;

/**
 * Свойства действия из `Overflow.items`.
 * `data-*` / `aria-*` / `title` / `id` пробрасываются на видимую кнопку и пункт в меню ⋯.
 */
export type OverflowItemProps = {
	/** Стабильный id (для ActionList и DOM `id` видимой кнопки). Если не задан — генерируется. */
	id?: string;
	/** Иконка; необязательна — без неё всегда показывается лейбл. */
	icon?: ReactNode;
	/** Подпись действия. */
	label: ReactNode;
	/** Строка для фильтра/a11y, если `label` не текст. */
	textValue?: string;
	disabled?: boolean;
	onSelect?: () => void;
	className?: string;
} & Omit<OverflowItemDomProps, 'id' | 'disabled' | 'className'>;

/**
 * Как считать ширину корня.
 * - `content` — по видимым children;
 * - `container` — на всю ширину родителя: сколько влезает, считает `useFitCount`.
 */
export type OverflowFit = 'content' | 'container';

/**
 * Свойства `Overflow`.
 *
 * `items` — панель действий (`visibleCount`, `display`, `longPress`).
 * `fit="container"` без `visibleCount` прячет не влезшие действия в ⋯.
 * `children` без `items` — произвольное содержимое, измеряемое по ширине
 * (`fit`, `maxVisible`, `gap`); при `longPress` + `items` — контент строки.
 */
export interface OverflowProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
	/** Действия панели; при `longPress` — пункты меню. Пустой массив — режим действий без кнопок. */
	items?: OverflowItemProps[];
	/**
	 * Произвольное содержимое для измерения ширины.
	 * При `longPress` + `items` — контент строки перед действиями.
	 */
	children?: ReactNode;
	/**
	 * Сколько действий из `items` показывать снаружи.
	 * `0` — все только в меню ⋯.
	 * Не задано / `Infinity` — показать все (⋯ не нужен),
	 * либо при `fit="container"` — сколько влезает по ширине контейнера.
	 */
	visibleCount?: number;
	/**
	 * Вид видимых действий из `items`. На меню ⋯ не влияет.
	 * @default 'icon-label'
	 */
	display?: OverflowDisplay;
	/**
	 * Показать кнопку ⋯ (меню остаётся доступным через `longPress`, если скрыта).
	 * @default true
	 */
	showOverflowTrigger?: boolean;
	/**
	 * Long-press по хосту открывает меню ⋯.
	 * При `items` `children` рендерятся как контент строки (SwipeToAction, Item, …),
	 * без `items` — измеряемое содержимое.
	 * @default false; при `true` кнопка ⋯ на touch+mobile скрыта, пока не задан `showOverflowTrigger`.
	 */
	longPress?: boolean;
	/** Задержка long-press, мс. @default 500 */
	longPressMs?: number;
	/**
	 * Порог смещения (px) для отмены long-press.
	 * @default 8
	 */
	moveThreshold?: number;
	/** Размер видимых кнопок и ⋯. @default 'sm' для `items`, 'md' для измерения. */
	size?: ControlSize;
	/** Заголовок Sheet на мобильных. */
	mobileTitle?: ReactNode;
	/** Промежуток между измеряемыми `children`. @default 'md' */
	gap?: GroupGap;
	/**
	 * Ширина корня. `container` — на всю ширину родителя, лишнее в ⋯.
	 * @default 'content'
	 */
	fit?: OverflowFit;
	/** Верхний предел видимых элементов поверх измерения ширины. */
	maxVisible?: number;
	/** Выравнивание панели `Dropdown` в режиме измерения. @default 'end' */
	align?: DropdownAlign;
	/** Подпись кнопки ⋯ в режиме измерения. */
	moreLabel?: string;
	/** Корень панели. При `longPress` — хост `ActionSheetTrigger`. */
	rootRef?: Ref<HTMLDivElement>;
}
