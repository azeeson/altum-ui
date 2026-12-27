import type {CSSProperties, MouseEvent} from 'react';
import type {LineChartProps} from './LineChart.types';
export type {ChartDataset, LineChartProps} from './LineChart.types';

import {useId, useState} from 'react';
import styles from './LineChart.module.css';
import {cn} from '../../core/utils/cn';
import {useLocale} from '../../locales/localeContext';
import {chartRu as ru_chart} from '../../locales/domains/data';
import {
	ChartCartesian,
	ChartHoverBubble,
	chartPointX,
	clearHover as clearChartHover,
	handleChartOver,
	type ChartHover,
	type ChartLegendItem,
} from '../../base/ChartBase';

const localeFallback = {
	chart: ru_chart,
};

function bezier(
	data: number[],
	getX: (index: number) => number,
	getY: (value: number) => number,
): string {
	let d = '';
	for (let i = 0; i < data.length - 1; i++) {
		const x0 = getX(i);
		const x1 = getX(i + 1);
		const mid = (x0 + x1) / 2;
		d += `C${mid} ${getY(data[i])} ${mid} ${getY(data[i + 1])} ${x1} ${getY(data[i + 1])}`;
	}
	return d;
}

function splinePath(
	data: number[],
	getX: (index: number) => number,
	getY: (value: number) => number,
): string {
	if (data.length === 0) return '';
	return `M${getX(0)} ${getY(data[0])}${bezier(data, getX, getY)}`;
}

function areaPath(
	data: number[],
	getX: (index: number) => number,
	getY: (value: number) => number,
): string {
	if (data.length === 0) return '';
	const startX = getX(0);
	const endX = getX(data.length - 1);
	const zero = getY(0);
	return `M${startX} ${zero}L${startX} ${getY(data[0])}${bezier(data, getX, getY)}L${endX} ${zero}Z`;
}

function renderLineGradients(gradientUid: string, items: ChartLegendItem[]) {
	return items.map((item, index) => (
		<linearGradient
			key={index}
			id={`${gradientUid}-${index}`}
			x1='0'
			y1='0'
			x2='0'
			y2='1'
		>
			<stop
				offset='0%'
				stopColor={item.color}
				stopOpacity='0.12'
			/>
			<stop
				offset='100%'
				stopColor={item.color}
				stopOpacity='0'
			/>
		</linearGradient>
	));
}

/**
 * Линейный SVG-график с несколькими сериями данных и hover-подсказками.
 * Наведение читается на общей группе (`data-point`).
 *
 * @component
 * @example
 * <LineChart
 *   categories={['Пн', 'Вт', 'Ср']}
 *   datasets={[{ name: 'Продажи', color: '#3b82f6', data: [12, 19, 8] }]}
 * />
 */
export const LineChart = ({
	categories,
	datasets,
	height = 300,
	showValues = false,
	showHoverValue = true,
	className,
	rootRef,
	...rest
}: LineChartProps) => {
	const {t} = useLocale(localeFallback);
	const gradientUid = useId().replace(/:/g, '');
	const [hover, setHover] = useState<ChartHover>(null);

	function clearHover() {
		clearChartHover(setHover);
	}

	function onPointOver(event: MouseEvent<SVGGElement>) {
		handleChartOver(event, '[data-point]', ['data-series', 'data-index'], setHover);
	}

	return (
		<ChartCartesian
			rootRef={rootRef}
			categories={categories}
			datasets={datasets}
			height={height}
			className={cn(styles.root, className)}
			getX={chartPointX}
			aria-label={t('chart.line')}
			onPlotLeave={clearHover}
			{...rest}
		>
			{(plot) => {
				const point = hover && datasets[hover[0]];
				return (
					<g
						onMouseOver={onPointOver}
						onMouseLeave={clearHover}
					>
						<defs>
							{renderLineGradients(gradientUid, plot.items)}
						</defs>
						{datasets.map((dataset, datasetIndex) => (
							<path
								key={`area-${dataset.name}`}
								d={areaPath(dataset.data, plot.getX, plot.getY)}
								fill={`url(#${gradientUid}-${datasetIndex})`}
								data-dimmed={hover && hover[0] !== datasetIndex ? '' : undefined}
							/>
						))}
						{datasets.map((dataset, datasetIndex) => {
							const seriesOn = hover?.[0] === datasetIndex;
							const color = plot.items[datasetIndex].color;
							return (
								<g key={dataset.name}>
									<path
										className={styles.line}
										d={splinePath(dataset.data, plot.getX, plot.getY)}
										style={{'--local-color': color} as CSSProperties}
										data-dimmed={hover && !seriesOn ? '' : undefined}
										data-active={seriesOn ? '' : undefined}
									/>
									{dataset.data.map((value, index) => {
										const on = seriesOn && hover?.[1] === index;
										return (
											<g
												key={index}
												data-point=''
												data-series={datasetIndex}
												data-index={index}
											>
												<circle
													className={styles.hitArea}
													cx={plot.getX(index)}
													cy={plot.getY(value)}
													r={12}
												/>
												<circle
													className={styles.node}
													cx={plot.getX(index)}
													cy={plot.getY(value)}
													r={4}
													style={{'--local-color': color} as CSSProperties}
													data-dimmed={hover && !on ? '' : undefined}
													data-active={on ? '' : undefined}
												/>
												{showValues && (
													<text
														className={styles.value}
														x={plot.getX(index)}
														y={plot.getY(value) - 8}
														textAnchor='middle'
													>
														{value}
													</text>
												)}
											</g>
										);
									})}
								</g>
							);
						})}
						{point && hover && showHoverValue && (
							<ChartHoverBubble
								x={plot.getX(hover[1])}
								y={plot.getY(point.data[hover[1]])}
								canvasWidth={plot.width}
								color={plot.items[hover[0]].color}
								label={`${categories[hover[1]]} · ${point.name}: ${point.data[hover[1]]}`}
							/>
						)}
					</g>
				);
			}}
		</ChartCartesian>
	);
};
