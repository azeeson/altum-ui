/**
 * Рендер видимого окна виртуализатора: индексы `start…end` включительно,
 * пропуски в данных не создают пустых узлов.
 */
export function mapVirtualRange<T, R>(
	range: {
		start: number;
		end: number;
	},
	items: readonly T[],
	render: (item: T, index: number) => R,
): R[] {
	const nodes: R[] = [];
	for (let index = Math.max(0, range.start); index <= range.end; index += 1) {
		const item = items[index];
		if (item === undefined) continue;
		nodes.push(render(item, index));
	}
	return nodes;
}
