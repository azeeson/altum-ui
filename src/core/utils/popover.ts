import type {AnchorAlign, AnchorSide} from '../../types';

declare module 'react' {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars -- параметр нужен для слияния с React.HTMLAttributes
	interface HTMLAttributes<T> {
		popover?: 'auto' | 'manual' | 'hint' | '';
		/**
		 * Нижний регистр: React 18 не знает camelCase `popoverTarget`
		 * и не ставит его на DOM.
		 */
		popovertarget?: string;
		popovertargetaction?: 'hide' | 'show' | 'toggle';
	}

	interface CSSProperties {
		anchorName?: string;
	}
}

declare global {
	interface ShowPopoverOptions {
		source?: Element | null;
	}

	interface HTMLElement {
		showPopover(options?: ShowPopoverOptions): void;
	}
}

/**
 * `start`/`end` держат край панели на краю якоря.
 * `center` — само имя стороны (`top`, `bottom`, `left`, `right`).
 */
const POSITION_AREA = {
	top: {
		start: 'top span-right',
		end: 'top span-left',
	},
	bottom: {
		start: 'bottom span-right',
		end: 'bottom span-left',
	},
	left: {
		start: 'left span-bottom',
		end: 'left span-top',
	},
	right: {
		start: 'right span-bottom',
		end: 'right span-top',
	},
} as const;

/**
 * Готовая строка CSS `position-area` для стороны и выравнивания якоря.
 * Компонент только подставляет её в стиль, без расчёта координат.
 */
export function positionArea(side: AnchorSide, align: AnchorAlign): string {
	if (align === 'center') return side;
	return POSITION_AREA[side][align];
}

const PLACED_SIDE = /^(top|bottom|left|right)$/;

/** Сторона из вычисленного `position-area`: `span-right` — выравнивание, не сторона. */
function sideFromPositionArea(area: string, preferred: AnchorSide): AnchorSide | null {
	const words = area.trim().split(/\s+/).filter((word) => PLACED_SIDE.test(word));
	if (words.length === 0) return null;
	if (words.length === 1) return words[0] as AnchorSide;
	const block = words.find((word) => word === 'top' || word === 'bottom');
	const inline = words.find((word) => word === 'left' || word === 'right');
	if (preferred === 'left' || preferred === 'right') return (inline ?? words[0]) as AnchorSide;
	return (block ?? words[0]) as AnchorSide;
}

/**
 * Фактическая сторона после flip. При переданном DOMRect якоря отсутствие
 * `position-area` компенсируется зазорами с допуском для стрелки Tooltip.
 */
export function readPlacedSide(
	node: HTMLElement,
	preferred: AnchorSide,
	anchor?: DOMRect,
): AnchorSide {
	const style = getComputedStyle(node) as CSSStyleDeclaration & {positionArea?: string};
	const placed = sideFromPositionArea(style.positionArea ?? '', preferred);
	if (placed) return placed;
	if (!anchor) return preferred;

	const bubble = node.getBoundingClientRect();
	const gaps: Array<[AnchorSide, number]> = [
		['top', anchor.top - bubble.bottom],
		['bottom', bubble.top - anchor.bottom],
		['left', anchor.left - bubble.right],
		['right', bubble.left - anchor.right],
	];
	const touching = gaps
		.filter(([, gap]) => gap >= -2)
		.sort((a, b) => a[1] - b[1]);
	if (touching.length > 0) return touching[0][0];
	return gaps.sort((a, b) => b[1] - a[1])[0][0];
}

/** Стабильный id панели из `useId` — годится и как HTML id, и как хвост `anchor-name`. */
export function popoverDomId(reactId: string): string {
	return `altum-popover-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

/** Имя якоря CSS Anchor Positioning. Всегда dashed-ident. */
export function anchorNameFor(id: string): string {
	return `--${id}`;
}

function readAnchorNames(node: HTMLElement): string[] {
	return node.style.getPropertyValue('anchor-name')
		.split(',')
		.map((name) => name.trim())
		.filter(Boolean);
}

/** Добавляет dashed-ident в inline `anchor-name`, сохраняя остальные имена. */
export function addAnchorName(node: HTMLElement, name: string): void {
	const anchorName = name.trim();
	if (!anchorName) return;
	const names = readAnchorNames(node);
	if (!names.includes(anchorName)) names.push(anchorName);
	node.style.setProperty('anchor-name', names.join(', '));
}

/** Удаляет dashed-ident из inline `anchor-name`, сохраняя остальные имена. */
export function removeAnchorName(node: HTMLElement, name: string): void {
	const anchorName = name.trim();
	const names = readAnchorNames(node).filter((current) => current !== anchorName);
	if (names.length > 0) node.style.setProperty('anchor-name', names.join(', '));
	else node.style.removeProperty('anchor-name');
}

function canPopover(node: HTMLElement | null): node is HTMLElement {
	return node != null && node.hasAttribute('popover');
}

/**
 * Открыть нативный popover. Повторный вызов на уже открытом — no-op.
 * `source` — опциональный invoker (`popovertarget`); без него панель тоже открывается.
 */
export function showPopover(node: HTMLElement | null, source?: Element | null) {
	if (!canPopover(node) || node.matches(':popover-open')) return;
	if (source instanceof Element) {
		try {
			node.showPopover({source});
			if (node.matches(':popover-open')) return;
		} catch {
			/* Safari / старые движки без ShowPopoverOptions.source */
		}
	}
	node.showPopover();
}

/** Закрыть нативный popover. Повторный вызов на закрытом — no-op. */
export function hidePopover(node: HTMLElement | null) {
	if (!canPopover(node) || !node.matches(':popover-open')) return;
	node.hidePopover();
}

/** Панель, на которую указывает `popovertarget` узла. */
export function popoverFromInvoker(node: EventTarget | null): HTMLElement | null {
	if (!(node instanceof HTMLElement)) return null;
	const id = node.getAttribute('popovertarget');
	if (!id) return null;
	const panel = document.getElementById(id);
	return panel instanceof HTMLElement ? panel : null;
}
