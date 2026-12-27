import type {ReactNode, RefCallback, RefObject} from 'react';

/**
 * Children как render-prop: получает slot-пропсы и ref контентного узла.
 */
export type RenderChildrenFn<P> = (props: P, contentRef: RefCallback<HTMLElement>) => ReactNode;

/**
 * Режим render-prop: `children` — функция `(props, contentRef) => ReactNode`.
 */
export interface EnrichedThroughFn<P> {
	children: RenderChildrenFn<P>;
}

export type RenderChildrenOptions<P> = {
	children: RenderChildrenFn<P>;
	/** Пропсы, которые слот навешивает на хост. */
	props: P;
	contentRef?: RefCallback<HTMLElement> | RefObject<HTMLElement | null> | null;
};

const noopRef: RefCallback<HTMLElement> = () => {};

/**
 * Отрисовка render-prop children: `children(props, contentRef)`.
 * `contentRef` нормализуется в callback; без ref — noop.
 */
export function renderChildren<P extends object>({
	children,
	props,
	contentRef,
}: RenderChildrenOptions<P>): ReactNode {
	let refCallback: RefCallback<HTMLElement> = noopRef;
	if (typeof contentRef === 'function') {
		refCallback = contentRef;
	} else if (contentRef != null) {
		const ref = contentRef;
		refCallback = (node) => {
			(ref as {current: HTMLElement | null}).current = node;
		};
	}

	return children(props, refCallback);
}
