import type {CSSProperties} from 'react';
import type {Column} from './Table.types';

/** Имя переменной смещения sticky-left колонки (px). */
export function tableColLeftVar(index: number): string {
	return `--altum-table-col-left-${index}`;
}

/** Пол колонки без явного размера: иначе `table-layout: fixed` сжимает ячейки. */
export const TABLE_COL_FLOOR_PX = 120;

/** Ширина control-колонок expand / select. */
export const TABLE_CONTROL_COL_PX = 40;

/**
 * Нижняя граница колонки: числовая ширина, `minWidth` или пол.
 * Строковая ширина (`20%`) в сумму не входит — берётся `minWidth` или пол.
 */
export function declaredColWidth(width?: number | string, minWidth?: number): number {
	const numeric = typeof width === 'number' ? width : undefined;
	if (numeric != null && minWidth != null) return Math.max(numeric, minWidth);
	if (numeric != null) return numeric;
	if (minWidth != null) return minWidth;
	return TABLE_COL_FLOOR_PX;
}

/**
 * Минимальная ширина таблицы: сумма полов колонок.
 * При контейнере уже этой суммы таблица скроллится, а не сжимает ячейки.
 */
export function tableMinWidth<T extends object>(
	columns: Array<Pick<Column<T>, 'key' | 'width' | 'minWidth'>>,
	canExpand: boolean,
	canSelect: boolean,
	resized?: ReadonlyMap<string, number>,
): number {
	let sum = 0;
	if (canExpand) sum += TABLE_CONTROL_COL_PX;
	if (canSelect) sum += TABLE_CONTROL_COL_PX;
	for (const col of columns) {
		const override = resized?.get(String(col.key));
		sum += override ?? declaredColWidth(col.width, col.minWidth);
	}
	return sum;
}

/**
 * Явная ширина `<col>`, чтобы fixed-layout не делил колонки поровну и не схлопывал их.
 * Строковая ширина сохраняется; пол уходит в `minWidth`.
 */
export function columnColStyle(
	width: number | string | undefined,
	minWidth: number | undefined,
	resized: number | undefined,
): CSSProperties {
	const floor = resized ?? declaredColWidth(width, minWidth);
	if (typeof width === 'string' && resized == null) {
		return {
			width,
			minWidth: floor,
		};
	}
	return {
		width: floor,
		minWidth: floor,
	};
}

/** Ссылка на живой sticky-left offset, вычисленный один раз на `<table>`. */
export const tableColCellStyle = (
	index: number,
	sticky?: 'left' | 'right',
): CSSProperties | undefined => sticky === 'left'
	? {'--altum-table-col-left': `var(${tableColLeftVar(index)}, 0px)`} as CSSProperties
	: undefined;

/** Select-колонка следует за expand-колонкой через живой offset на `<table>`. */
export function tableControlStickyStyle(): CSSProperties {
	return {
		'--altum-table-col-left': `var(--altum-table-control-select-left, ${TABLE_CONTROL_COL_PX}px)`,
	} as CSSProperties;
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
	const stickyStyle: Record<string, string> = {};
	let stickyLeftEdgeKeyId: string | undefined;
	let left = (canExpand ? TABLE_CONTROL_COL_PX : 0) + (canSelect ? TABLE_CONTROL_COL_PX : 0);
	if (canExpand && canSelect) {
		stickyStyle['--altum-table-control-select-left'] = `${TABLE_CONTROL_COL_PX}px`;
	}
	columns.forEach((col, index) => {
		if (col.sticky !== 'left') return;
		const key = String(col.key);
		stickyStyle[tableColLeftVar(index)] = `${left}px`;
		stickyLeftEdgeKeyId = key;
		left += declaredColWidth(col.width, col.minWidth);
	});
	return {
		stickyStyle: stickyStyle as CSSProperties,
		stickyLeftEdgeKeyId,
	};
}
