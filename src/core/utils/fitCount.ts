/**
 * Сколько элементов влезает в строку с хвостом («+N»).
 * Общая арифметика для `MultiSelect` (чипы + счётчик) и `Overflow` (пункты + ⋯).
 *
 * `tailWidth` — ширина хвоста; функция получает число скрытых элементов.
 * `minVisible` — сколько оставить при нехватке места (0 — только хвост, 1 — один элемент).
 * `slack` — допуск на субпиксели, чтобы визуально влезающий элемент не прятался.
 */
export function fitCount({
	available,
	widths,
	gap,
	tailWidth = 0,
	maxVisible,
	minVisible = 0,
	slack = 0,
}: {
	available: number;
	widths: readonly number[];
	gap: number;
	tailWidth?: number | ((hidden: number) => number);
	maxVisible?: number;
	minVisible?: number;
	slack?: number;
}): number {
	const total = widths.length;
	if (total === 0 || available <= 0) return minVisible;

	const limit = maxVisible === undefined
		? total
		: Math.min(total, Math.max(0, Math.floor(maxVisible)));
	const tail = typeof tailWidth === 'function' ? tailWidth : () => tailWidth;
	const used = (count: number) => {
		let sum = 0;
		for (let index = 0; index < count; index += 1) sum += widths[index] ?? 0;
		return sum + gap * Math.max(0, count - 1);
	};

	if (limit >= total && used(total) <= available + slack) return total;

	for (let count = limit; count >= minVisible; count -= 1) {
		const hidden = total - count;
		if (hidden <= 0) continue;
		const width = used(count) + (count > 0 ? gap : 0) + tail(hidden);
		if (width <= available + slack) return count;
	}
	return minVisible;
}
