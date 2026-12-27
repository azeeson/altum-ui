import {
	beginPointerDrag,
	hasPointerCapture,
	setTranslate3d,
} from '../../core/utils/dom';

export const SORTABLE_INDEX = 'data-sortable-index';
export const SORTABLE_ID = 'data-sortable-id';
export const SORTABLE_HANDLE = 'data-sortable-handle';
export const SORTABLE_MOVE = 'data-sortable-move';

/** Кнопки и поля внутри строки не начинают перетаскивание, ручка — начинает. */
export const DRAG_IGNORE = `button:not([${SORTABLE_HANDLE}]), a, input, textarea, select, label, `
	+ '[contenteditable], [role="switch"], [role="checkbox"], [data-no-drag]';

type ReorderSession = {
	from: number;
	hover: number;
	step: number;
	list: HTMLElement;
	row: HTMLElement;
	nodes: HTMLElement[];
	onCommit: (from: number, hover: number) => void;
	onEnd?: () => void;
	dispose: () => void;
};

let reorderSession: ReorderSession | null = null;

function listGap(list: HTMLElement) {
	const gap = parseFloat(getComputedStyle(list).gap);
	return Number.isFinite(gap) ? gap : 8;
}

/** Индекс слота по layout-боксу строки (без transform в mid). */
function resolveHoverIndex(
	nodes: readonly HTMLElement[],
	listTop: number,
	from: number,
	clientY: number,
) {
	let hover = from;
	for (let index = 0; index < nodes.length; index++) {
		if (index === from) continue;
		const node = nodes[index];
		if (!node) continue;
		const mid = listTop + node.offsetTop + node.offsetHeight / 2;
		if (index < from && clientY < mid) hover = Math.min(hover, index);
		else if (index > from && clientY > mid) hover = Math.max(hover, index);
	}
	return hover;
}

function shiftNeighbors(
	nodes: readonly HTMLElement[],
	from: number,
	hover: number,
	step: number,
) {
	for (let index = 0; index < nodes.length; index++) {
		if (index === from) continue;
		const node = nodes[index];
		if (!node) continue;
		if (index >= hover && index < from) setTranslate3d(node, 0, step);
		else if (index <= hover && index > from) setTranslate3d(node, 0, -step);
		else node.style.transform = '';
	}
}

function placeMoved(nodes: readonly HTMLElement[], from: number, hover: number) {
	if (from === hover) return;
	const moved = nodes[from];
	const parent = moved?.parentElement;
	if (!moved || !parent) return;
	const ref = (hover > from ? nodes[hover + 1] : nodes[hover]) ?? null;
	if (ref && ref.parentNode !== parent) return;
	parent.insertBefore(moved, ref);
}

function clearDropMark(nodes: readonly HTMLElement[]) {
	for (const node of nodes) node.removeAttribute('data-drop');
}

function markDrop(nodes: readonly HTMLElement[], from: number, hover: number) {
	clearDropMark(nodes);
	if (from === hover) return;
	const target = nodes[hover];
	if (!target) return;
	target.setAttribute('data-drop', hover > from ? 'after' : 'before');
}

/**
 * Снимает жест. `commit` вставляет строку в слот hover и зовёт `onCommit`.
 * Отмена — тот же сброс, без перестановки.
 */
function finishReorder(current: ReorderSession, commit: boolean) {
	if (reorderSession !== current) return;
	reorderSession = null;
	current.dispose();
	current.list.removeAttribute('data-layout-active');
	current.row.removeAttribute('data-dragging');
	current.row.removeAttribute('aria-grabbed');
	clearDropMark(current.nodes);
	for (const node of current.nodes) node.style.transform = '';
	if (commit) placeMoved(current.nodes, current.from, current.hover);
	if (commit && current.from !== current.hover) current.onCommit(current.from, current.hover);
	current.onEnd?.();
}

export function isReorderDragActive() {
	return reorderSession !== null;
}

/** Сбрасывает жест перестановки без смены порядка. */
export function cancelReorderDrag(list?: HTMLElement | null) {
	const current = reorderSession;
	if (!current || (list && current.list !== list)) return;
	finishReorder(current, false);
}

export type BeginSortableDragOptions = {
	list: HTMLElement;
	from: number;
	pointerId: number;
	clientY: number;
	/** CSS-селектор строк внутри списка. @default `:scope [data-sortable-index]` */
	rowSelector?: string;
	onCommit: (from: number, hover: number) => void;
	onEnd?: () => void;
};

/** Жест перестановки на корне списка без React-рендера строк до отпускания. */
export function beginSortableDrag({
	list,
	from,
	pointerId,
	clientY,
	rowSelector = ':scope [data-sortable-index]',
	onCommit,
	onEnd,
}: BeginSortableDragOptions) {
	if (reorderSession) return;
	const nodes = Array.from(list.querySelectorAll<HTMLElement>(rowSelector));
	const row = nodes[from];
	if (!row) return;

	const current: ReorderSession = {
		from,
		hover: from,
		step: row.offsetHeight + listGap(list),
		list,
		row,
		nodes,
		onCommit,
		onEnd,
		dispose: () => {},
	};
	current.dispose = beginPointerDrag({
		target: list,
		pointerId,
		startX: 0,
		startY: clientY,
		onMove: ({dy, event}) => {
			if (reorderSession !== current) return;
			setTranslate3d(row, 0, dy);
			const hover = resolveHoverIndex(
				nodes,
				list.getBoundingClientRect().top,
				from,
				event.clientY,
			);
			if (hover === current.hover) return;
			current.hover = hover;
			shiftNeighbors(nodes, from, hover, current.step);
			markDrop(nodes, from, hover);
		},
		onEnd: () => {
			finishReorder(current, true);
		},
		onCancel: () => cancelReorderDrag(list),
	});
	if (!hasPointerCapture(list, pointerId)) {
		current.dispose();
		return;
	}

	reorderSession = current;
	list.setAttribute('data-layout-active', '');
	row.setAttribute('data-dragging', '');
	row.setAttribute('aria-grabbed', 'true');
}

export {
	isReorderDragActive as isSortableDragActive,
	cancelReorderDrag as cancelSortableDrag,
};
