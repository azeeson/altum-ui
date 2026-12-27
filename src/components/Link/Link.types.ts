import type {
	ComponentPropsWithoutRef,
	ElementType,
	ReactNode,
	Ref,
} from 'react';

/** Визуальный вариант ссылки. */
export type LinkVariant = 'primary' | 'secondary' | 'muted';

/** Семантический статус ссылки. */
export type LinkStatus = 'default' | 'danger';
/** Тон ссылки; новый алиас `LinkStatus`. */
export type LinkTone = LinkStatus;

/** Размер текста ссылки; без пропа — `inherit` от родителя. */
export type LinkSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Свойства `Link`.
 * Полиморфный `as`: нативный `<a>` по умолчанию или роутерный компонент
 * (`<RouterLink to="…" />`). Пропсы выбранного элемента (`href`, `to`, `onClick`, …)
 * пробрасываются как есть; `ref` получает `rootRef`.
 */
export type LinkProps<T extends ElementType = 'a'> = {
	/** Корень: тег (`'a'`, `'button'`) или компонент роутера. @default `'a'` */
	as?: T;
	/** `primary` — бренд; `secondary` / `muted` — quieter. */
	variant?: LinkVariant;
	/** Тон ссылки. @default `'default'` */
	tone?: LinkTone;
	/** @deprecated Используйте `tone`. */
	status?: LinkStatus;
	/** Если не задан — размер наследуется от родителя (`font-size: inherit`). */
	size?: LinkSize;
	/** @deprecated `bold` — алиас `semibold` (600). */
	weight?: 'normal' | 'medium' | 'bold';
	/** Текст или смешанные дети выбранного `as`. */
	children: ReactNode;
	/** DOM-узел выбранного `as`. */
	rootRef?: Ref<HTMLElement>;
	target?: string;
	rel?: string;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'color' | 'children' | 'target' | 'rel'>;
