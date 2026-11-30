import type {CSSProperties} from 'react';
import type {Column} from './Table.types';

/** Суффикс CSS-переменной колонки: только символы, допустимые в custom property. */
function tableColToken(key: string): string {
	return key.replace(/[^a-zA-Z0-9_-]/g, '-');
}

/** Имя переменной смещения sticky-left колонки (px). */
export function tableColLeftVar(key: string): string {
	return `--altum-table-col-left-${tableColToken(key)}`;
}

/** Ширина для начального расчёта sticky-offset и fallback при измерении. */
export function declaredColWidth(width?: number | string): number {
	return typeof width === 'number' ? width : 120;
}

/** `left` sticky-колонки: живая переменная на хосте, иначе расчётное смещение (px). */
export function tableColLeftValue(key: string, offset: number): string {
	return `var(${tableColLeftVar(key)}, ${offset}px)`;
}

/** Локальная ссылка на sticky-left offset ячейки. */
export const tableColCellStyle = (
	key: string,
	o: {
		sticky?: 'left' | 'right';
		stickyLeft?: number;
	},
): CSSProperties | undefined => o.sticky === 'left'
	? {'--altum-table-col-left': tableColLeftValue(key, o.stickyLeft ?? 0)} as CSSProperties
	: undefined;

/** Sticky offset для control-колонок (expand/select), если > 0. */
export function tableControlStickyStyle(left: number): CSSProperties | undefined {
	if (left <= 0) return undefined;
	return {'--altum-table-col-left': `${left}px`} as CSSProperties;
}

export function stickyAttrs(sticky: 'left' | 'right' | undefined, isEdge: boolean) {
	if (!sticky) return undefined;
	return {
		'data-sticky': sticky,
		'data-sticky-edge': isEdge ? sticky : undefined,
	};
}

export function tableGeometry<T extends object>(
	columns: Column<T>[],
	canExpand: boolean,
	canSelect: boolean,
) {
	const stickyLeftOffsets: Record<string, number> = {};
	let stickyLeftEdgeKeyId: string | undefined;
	let left = 0;
	if (canExpand) left += 40;
	if (canSelect) left += 40;
	columns.forEach((col) => {
		if (col.sticky !== 'left') return;
		const key = String(col.key);
		stickyLeftOffsets[key] = left;
		stickyLeftEdgeKeyId = key;
		left += declaredColWidth(col.width);
	});
	return {
		stickyLeftOffsets,
		stickyLeftEdgeKeyId,
	};
}
