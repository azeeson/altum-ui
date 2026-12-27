const DEFAULT_COLORS = [
	'var(--altum-color-chart-1)',
	'var(--altum-color-chart-2)',
	'var(--altum-color-chart-3)',
	'var(--altum-color-chart-4)',
	'var(--altum-color-chart-5)',
	'var(--altum-color-chart-6)',
];

const NEUTRAL_COLOR = 'var(--altum-color-chart-neutral)';

/**
 * Цвет серии: явный цвет → палитра `chart-1..6` → нейтральный для пустой серии.
 * Нейтральный токен используется, когда у серии нет данных (`BarChart`, `LineChart`)
 * или значение сегмента меньше/равно нулю (`DonutChart`).
 */
export function chartSeriesColor(
	index: number,
	explicitColor?: string,
	empty = false,
): string {
	if (explicitColor) return explicitColor;
	return empty ? NEUTRAL_COLOR : DEFAULT_COLORS[index % DEFAULT_COLORS.length];
}
