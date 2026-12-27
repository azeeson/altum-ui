import type {
	ComponentPropsWithoutRef,
	ReactNode,
	Ref,
} from 'react';

/**
 * Именованный размер аватара.
 */
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;

/**
 * Статус (кольцо).
 */
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';

/**
 * Свойства `Avatar`.
 */
export interface AvatarProps extends ComponentPropsWithoutRef<'div'> {
	src?: string;
	/** Имя для инициалов, если нет изображения */
	name?: string;
	/**
	 * Размер: токен `xs`…`xl` или число px.
	 * @default 'md'
	 */
	size?: AvatarSize;
	/** Кольцо статуса */
	status?: AvatarStatus;
	/** Форма: круг для людей, скруглённый квадрат для проектов. @default 'circle' */
	shape?: 'circle' | 'rounded';
	/** Fallback-иконка; по умолчанию `IconUser`, если нет name/src */
	icon?: ReactNode;
	/** DOM-узел корня. */
	rootRef?: Ref<HTMLDivElement>;
}

export interface AvatarGroupProps extends ComponentPropsWithoutRef<'div'> {
	/** Показать не больше N аватаров. */
	max?: number;
	/** Размер всех дочерних аватаров, если у них не задан свой. */
	size?: AvatarSize;
	/** Перекрытие соседних аватаров в px. */
	spacing?: number;
	/** DOM-узел корня. */
	rootRef?: Ref<HTMLDivElement>;
}
