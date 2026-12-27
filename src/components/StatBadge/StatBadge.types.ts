import type {
	ComponentPropsWithoutRef,
	ReactNode,
	Ref,
} from 'react';

/**
 * Свойства `StatBadge`.
 */
export interface StatBadgeProps extends ComponentPropsWithoutRef<'div'> {
	label: ReactNode;
	value: number | string;
	/** @deprecated Используйте `tone`. */
	variant?: 'default' | 'success' | 'warning' | 'error';
	/** Семантический тон метрики. */
	tone?: 'neutral' | 'success' | 'warning' | 'danger';
	size?: 'sm' | 'md' | 'lg';
	/**
	 * Выравнивание значения и подписи.
	 * `start` прижимает их к началу строки и убирает боковой padding.
	 * @default 'start'
	 */
	align?: 'start' | 'center' | 'end';
	/** DOM-узел корня. */
	rootRef?: Ref<HTMLDivElement>;
}
