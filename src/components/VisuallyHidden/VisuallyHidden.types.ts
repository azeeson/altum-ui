import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	ComponentPropsWithRef,
} from 'react';

type VisuallyHiddenElement = 'span' | 'div' | 'label';

/**
 * Свойства `VisuallyHidden`.
 */
export type VisuallyHiddenProps<T extends VisuallyHiddenElement = 'span'> = ComponentPropsWithoutRef<T> & {
	children: React.ReactNode;
	as?: T;
	/** DOM-узел выбранного `as`. */
	rootRef?: ComponentPropsWithRef<T>['ref'];
};
