import type {Dispatch, MouseEvent, SetStateAction} from 'react';
import {cn} from '../../core/utils/cn';
import styles from './ChartBase.module.css';
import type {ChartBaseProps} from './ChartBase.types';

export type ChartHover = [number, number] | null;
type ChartHoverSetter = Dispatch<SetStateAction<ChartHover>>;

export function clearHover(setHover: ChartHoverSetter) {
	setHover((prev) => (prev == null ? prev : null));
}

export function handleChartOver(
	event: MouseEvent<SVGGElement>,
	selector: string,
	attributes: [string, string],
	setHover: ChartHoverSetter,
) {
	const target = event.target;
	if (!(target instanceof Element)) return;
	const node = target.closest(selector);
	if (!node) return;
	const first = Number(node.getAttribute(attributes[0]));
	const second = Number(node.getAttribute(attributes[1]));
	if (Number.isNaN(first) || Number.isNaN(second)) return;
	setHover((prev) => (
		prev && prev[0] === first && prev[1] === second ? prev : [first, second]
	));
}

/**
 * Контейнер SVG-графика: ширина 100%, overflow visible у `svg`.
 *
 * @component
 */
export const ChartBase = ({
	children,
	className,
	rootRef,
	...rest
}: ChartBaseProps) => (
	<div
		ref={rootRef}
		className={cn(styles.root, className)}
		{...rest}
	>
		{children}
	</div>
);
