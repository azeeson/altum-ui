import {useLayoutEffect, useRef, useState, type RefObject} from 'react';
import {fitCount} from '../core/utils/fitCount';

/** Замер для `useFitCount`: доступная ширина, ширины элементов и хвост. */
export type FitCountMeasurement = {
	available: number;
	widths: readonly number[];
	gap: number;
	tailWidth?: number | ((hidden: number) => number);
	elements?: Element[];
};

export type UseFitCountOptions = {
	/** Выключить замер: меню открыто или строка не в одну линию. */
	enabled?: boolean;
	/** Ключ состава: при смене возвращает `count` до нового замера. */
	key: string;
	count: number;
	rootRef: RefObject<Element | null>;
	/** Читает актуальные размеры; `null` — измерить нельзя. */
	measure: () => FitCountMeasurement | null;
	/** Селектор элементов внутри корня для `ResizeObserver`. */
	observeSelector?: string;
	/**
	 * Перезамер при resize видимого элемента: временно показать все `count`
	 * элементов, чтобы обновить их ширины, и перезапустить `useLayoutEffect`.
	 * Нужно, когда скрытые элементы размонтированы (`Overflow` в режиме действий).
	 * @default false
	 */
	resetOnItemResize?: boolean;
	minVisible?: number;
	maxVisible?: number;
	slack?: number;
	/** Повторный замер после загрузки шрифтов. */
	watchFonts?: boolean;
};

/**
 * Сколько элементов влезает по ширине: `fitCount` + `ResizeObserver`.
 * Внутренний хук overflow-меню и `MultiSelect` — разрешённое исключение
 * Zero JS Layout Measurements.
 *
 * @returns Число видимых элементов или `null`, если замер невозможен.
 */
export function useFitCount({
	enabled = true,
	key,
	count,
	rootRef,
	measure,
	observeSelector,
	resetOnItemResize = false,
	minVisible,
	maxVisible,
	slack,
	watchFonts = false,
}: UseFitCountOptions): number | null {
	const measureRef = useRef(measure);
	measureRef.current = measure;
	const [revision, setRevision] = useState(0);
	const [state, setState] = useState<{
		key: string;
		value: number | null
	}>(() => ({
		key,
		value: count,
	}));
	const value = state.key !== key
		? count
		: state.value === null
			? null
			: Math.min(state.value, count);
	const valueRef = useRef(value);
	valueRef.current = value;

	useLayoutEffect(() => {
		if (!enabled) return undefined;
		const root = rootRef.current;
		if (!root) return undefined;

		let cancelled = false;
		let observer: ResizeObserver | undefined;
		/**
		 * Ширины дочерних узлов из прошлого отчёта: первый отчёт `ResizeObserver` —
		 * не resize, а начальный замер, поэтому он не запускает перезамер.
		 */
		const itemWidths = resetOnItemResize ? new WeakMap<Element, number>() : null;
		/* Родитель — доступная ширина при `fit="content"`: корень `max-content` не меняет ширину. */
		const observeAll = () => {
			if (!observer) return;
			observer.observe(root);
			const parent = root.parentElement;
			if (parent && parent !== root) observer.observe(parent);
			if (!observeSelector) return;
			for (const node of root.querySelectorAll(observeSelector)) observer.observe(node);
		};
		const read = () => {
			if (cancelled) return;
			const measurement = count === 0 ? null : measureRef.current();
			const next = count === 0
				? 0
				: measurement === null
					? null
					: fitCount({
						available: measurement.available,
						widths: measurement.widths,
						gap: measurement.gap,
						tailWidth: measurement.tailWidth,
						maxVisible,
						minVisible,
						slack,
					});
			setState((previous) => (
				previous.key === key && previous.value === next
					? previous
					: {
						key,
						value: next,
					}
			));
		};

		if (typeof ResizeObserver !== 'undefined') {
			observer = new ResizeObserver((entries) => {
				if (cancelled) return;
				let itemResized = false;
				if (itemWidths) {
					for (const entry of entries) {
						const target = entry.target;
						if (target === root || target === root.parentElement || !root.contains(target)) {
							continue;
						}
						const width = entry.contentRect.width;
						const previous = itemWidths.get(target);
						itemWidths.set(target, width);
						if (previous !== undefined && previous !== width) itemResized = true;
					}
				}
				/* Скрытые пункты размонтированы: без полного показа ширины не обновить. */
				if (itemResized && valueRef.current !== count) {
					valueRef.current = count;
					setState({
						key,
						value: count
					});
					setRevision((current) => current + 1);
					return;
				}
				read();
				observeAll();
			});
			observeAll();
		}
		read();

		if (watchFonts) {
			document.fonts?.ready.then(() => {
				if (!cancelled) read();
			}).catch(() => undefined);
		}

		return () => {
			cancelled = true;
			observer?.disconnect();
		};
	}, [
		count,
		enabled,
		key,
		maxVisible,
		minVisible,
		observeSelector,
		resetOnItemResize,
		revision,
		rootRef,
		slack,
		watchFonts,
	]);

	return value;
}
