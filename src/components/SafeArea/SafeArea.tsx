import type {
	SafeAreaEdges,
	SafeAreaProps,
} from './SafeArea.types';
export type {
	SafeAreaEdges,
	SafeAreaProps,
} from './SafeArea.types';

import type {CSSProperties, ElementType} from 'react';
import {toCssSize} from '../../core/utils/cssSize';
import styles from './SafeArea.module.css';
import {cn} from '../../core/utils/cn';

const TOP = 1;
const RIGHT = 2;
const BOTTOM = 4;
const LEFT = 8;

const EDGE_MASK: Record<SafeAreaEdges, number> = {
	top: TOP,
	right: RIGHT,
	bottom: BOTTOM,
	left: LEFT,
	x: RIGHT | LEFT,
	y: TOP | BOTTOM,
	all: TOP | RIGHT | BOTTOM | LEFT,
};

/**
 * Отступы под системные «небезопасные» зоны экрана.
 *
 * @component
 * @example
 * <SafeArea edges="top" fill as="main">{content}</SafeArea>
 */
export const SafeArea = ({
	edges = 'all',
	padding,
	fill = false,
	as: Component = 'div',
	children,
	className,
	style,
	rootRef,
	...rest
}: SafeAreaProps) => {
	const mask = Array.isArray(edges)
		? edges.reduce((m, e) => m | EDGE_MASK[e], 0)
		: EDGE_MASK[edges];
	const pad = padding !== undefined ? toCssSize(padding) : undefined;
	const Element = Component as ElementType;

	return (
		<Element
			ref={rootRef}
			className={cn(styles.root, className)}
			data-fill={fill ? '' : undefined}
			data-top={mask & TOP ? '' : undefined}
			data-right={mask & RIGHT ? '' : undefined}
			data-bottom={mask & BOTTOM ? '' : undefined}
			data-left={mask & LEFT ? '' : undefined}
			style={{
				...(pad ? {'--altum-safe-pad': pad} : {}),
				...style,
			} as CSSProperties}
			{...rest}
		>
			{children}
		</Element>
	);
};
