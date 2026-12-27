import type {ChartSeries} from '../../base/ChartBase';
import type {ComponentPropsWithoutRef, Ref} from 'react';

export interface ChartDataset extends ChartSeries {
	color: string;
}

/**
 * Свойства `LineChart`.
 */
export interface LineChartProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
	/** DOM-узел графика. */
	rootRef?: Ref<HTMLDivElement>;
	categories: string[];
	datasets: ChartDataset[];
	height?: number;
	/** Показывать значения в точках всегда. @default false */
	showValues?: boolean;
	/** Показывать значение при наведении. @default true */
	showHoverValue?: boolean;
}
