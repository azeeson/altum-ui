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
	variant?: 'default' | 'success' | 'warning' | 'error';
	size?: 'sm' | 'md';
	/** DOM-узел корня. */
	rootRef?: Ref<HTMLDivElement>;
}
