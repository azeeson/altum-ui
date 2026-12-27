import type {
	ComponentPropsWithoutRef,
	ReactNode,
	Ref,
} from 'react';

/**
 * Свойства `Collapse`.
 */
export interface CollapseProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
	/** Управляемое состояние: `true` раскрывает содержимое, `false` сворачивает. */
	open: boolean;
	children: ReactNode;
	/** DOM-узел корня. */
	rootRef?: Ref<HTMLDivElement>;
}
