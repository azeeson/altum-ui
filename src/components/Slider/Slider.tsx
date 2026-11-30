import type {
	RangeValue,
	SliderProps,
} from './Slider.types';
export type {
	RangeValue,
	SliderSingleProps,
	SliderRangeProps,
	SliderProps,
} from './Slider.types';

import {useEffect, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent} from 'react';
import {useControlledState} from '../../hooks/useControlledState';
import styles from './Slider.module.css';
import focusRing from '../../styles/focusRing.module.css';
import {cn} from '../../core/utils/cn';
import {clamp, unitRatio, valueFromTrackClientX} from '../../core/utils/math';
import {beginPointerDrag} from '../../core/utils/dom';
import {getFormControlState} from '../../core/utils/form';
import {useLocale} from '../../locales/localeContext';
import {ruSlice as ru_slider} from '../../locales/slices/slider.ru';

const localeFallback = {
	slider: ru_slider,
};

/** Доли 0…1 на трек; проценты и bar — в CSS (`calc(var(--local-ratio) * 100%)`). */
const trackRatioVars = (ratios: number[], isRange: boolean): CSSProperties => {
	if (isRange) {
		return {
			'--local-ratio-0': ratios[0],
			'--local-ratio-1': ratios[1],
		} as CSSProperties;
	}
	return {
		'--local-ratio': ratios[0],
	} as CSSProperties;
};

/**
 * Ползунок: одно значение или диапазон «от–до» (два thumb).
 *
 * Режим определяется типом `value ?? defaultValue` (`number` | `[number, number]`).
 * Без `value` используется внутреннее состояние с начальным `defaultValue`.
 * В DOM пишутся доли `--local-ratio` (0…1); ширину/сдвиг считает CSS.
 * `onChange` — на отпускании, по клику в трек и с клавиатуры.
 *
 * @component
 * @example
 * <Slider value={volume} onChange={setVolume} />
 * @example
 * <Slider value={range} onChange={setRange} min={0} max={1000} step={10} />
 * @example
 * <Slider defaultValue={35} />
 */
export const Slider = ({
	min = 0,
	max = 100,
	step = 1,
	disabled = false,
	readOnly = false,
	showValues = true,
	className,
	style,
	'aria-label': ariaLabel,
	value: controlledValue,
	defaultValue,
	onChange,
	rootRef,
	...rest
}: SliderProps) => {
	const modeValue = controlledValue ?? defaultValue;
	const isRange = Array.isArray(modeValue);
	const initialValue: number | RangeValue = isRange
		? (Array.isArray(defaultValue) ? defaultValue : [min, max])
		: (typeof defaultValue === 'number' ? defaultValue : min);
	const [value, setValue] = useControlledState<number | RangeValue>(controlledValue, initialValue);
	const values = Array.isArray(value) ? value : [value];
	const {t} = useLocale(localeFallback);
	const {isReadOnly, isInteractive} = getFormControlState({
		disabled,
		readOnly,
	});
	const ratios = values.map((item) => unitRatio(item, min, max));
	const trackRef = useRef<HTMLDivElement>(null);
	const dragRef = useRef<number[] | null>(null);
	const dragDisposeRef = useRef<(() => void) | null>(null);
	const valuesRef = useRef(values);
	valuesRef.current = values;
	const latest = useRef({
		min,
		max,
		step,
		isRange,
		setValue,
		onChange,
	});
	latest.current = {
		min,
		max,
		step,
		isRange,
		setValue,
		onChange,
	};
	useEffect(() => () => dragDisposeRef.current?.(), []);

	const emit = (next: number[]) => {
		const current = latest.current;
		if (current.isRange) {
			const from = clamp(Math.min(next[0], next[1]), current.min, current.max);
			const to = clamp(Math.max(next[0], next[1]), current.min, current.max);
			const nextValue: RangeValue = [from, to];
			current.setValue(nextValue);
			(current.onChange as ((value: RangeValue) => void) | undefined)?.(nextValue);
			return;
		}
		const nextValue = clamp(next[0], current.min, current.max);
		current.setValue(nextValue);
		(current.onChange as ((value: number) => void) | undefined)?.(nextValue);
	};

	const valueFromClientX = (clientX: number, track: HTMLElement) => {
		const current = latest.current;
		return valueFromTrackClientX(clientX, track, current.min, current.max, current.step);
	};

	const paint = (index: number, next: number[]) => {
		const track = trackRef.current;
		if (!track) return;
		const current = latest.current;
		const nextRatios = next.map((item) => unitRatio(item, current.min, current.max));
		if (current.isRange) {
			track.style.setProperty('--local-ratio-0', String(nextRatios[0]));
			track.style.setProperty('--local-ratio-1', String(nextRatios[1]));
		} else {
			track.style.setProperty('--local-ratio', String(nextRatios[0]));
		}
		const handle = track.querySelector<HTMLElement>(`[data-thumb='${index}']`);
		if (handle) {
			handle.setAttribute('aria-valuenow', String(next[index]));
			const tooltip = handle.querySelector(`.${styles.tooltip}`);
			if (tooltip) tooltip.textContent = String(next[index]);
		}
	};

	const normalizeDrag = (next: number[], index: number) => {
		if (!latest.current.isRange) return [next[index] ?? next[0]];
		if (next.length === 2) return next;
		const active = next[0];
		const other = valuesRef.current[index === 0 ? 1 : 0] ?? active;
		return index === 0
			? [Math.min(active, other), other]
			: [other, Math.max(active, other)];
	};

	const commitDrag = (index: number) => {
		dragDisposeRef.current = null;
		const next = dragRef.current;
		if (!next) return;
		dragRef.current = null;
		emit(normalizeDrag(next, index));
	};

	const thumbIndex = (target: EventTarget | null) => {
		if (!(target instanceof HTMLElement)) return null;
		const thumb = target.closest<HTMLElement>('[data-thumb]');
		if (!thumb) return null;
		const index = Number(thumb.dataset.thumb);
		return Number.isInteger(index) ? index : null;
	};

	const onTrackPointerDown = (event: PointerEvent<HTMLDivElement>) => {
		if (!isInteractive) return;
		const index = thumbIndex(event.target);
		if (index != null) {
			event.preventDefault();
			if (dragDisposeRef.current) return;
			const endDrag = () => commitDrag(index);
			dragDisposeRef.current = beginPointerDrag({
				target: event.currentTarget,
				pointerId: event.pointerId,
				startX: event.clientX,
				startY: event.clientY,
				onMove: ({event: moveEvent}) => {
					const track = trackRef.current;
					if (!track) return;
					const next = valueFromClientX(moveEvent.clientX, track);
					const previous = dragRef.current;
					const base = previous?.length === 2 ? previous : valuesRef.current;
					const other = base[index === 0 ? 1 : 0] ?? next;
					const nextValues = !latest.current.isRange
						? [next]
						: index === 0
							? [Math.min(next, other), other]
							: [other, Math.max(next, other)];
					dragRef.current = nextValues;
					paint(index, nextValues);
				},
				onEnd: endDrag,
				onCancel: endDrag,
			});
			return;
		}
		const next = valueFromClientX(event.clientX, event.currentTarget);
		const current = valuesRef.current;
		if (!isRange) {
			emit([next]);
			return;
		}
		const closerToStart = Math.abs(next - current[0]) <= Math.abs(next - current[1]);
		emit(closerToStart ? [next, current[1]] : [current[0], next]);
	};

	const onTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (!isInteractive) return;
		const index = thumbIndex(event.target);
		if (index == null) return;
		const current = valuesRef.current;
		if (event.key === 'Home' || event.key === 'End') {
			event.preventDefault();
			const edge = event.key === 'Home' ? min : max;
			if (!isRange) emit([edge]);
			else if (index === 0) emit([Math.min(edge, current[1]), current[1]]);
			else emit([current[0], Math.max(edge, current[0])]);
			return;
		}
		const delta =
			event.key === 'ArrowLeft' || event.key === 'ArrowDown'
				? -step
				: event.key === 'ArrowRight' || event.key === 'ArrowUp'
					? step
					: 0;
		if (!delta) return;
		event.preventDefault();
		const next = current[index] + delta;
		if (!isRange) emit([next]);
		else if (index === 0) emit([next, current[1]]);
		else emit([current[0], next]);
	};

	return (
		<div
			{...rest}
			ref={rootRef}
			className={cn(styles.wrapper, className)}
			style={style}
			aria-readonly={isReadOnly || undefined}
			data-readonly={isReadOnly ? '' : undefined}
			data-disabled={disabled ? '' : undefined}
		>
			<div
				ref={trackRef}
				className={styles.track}
				style={trackRatioVars(ratios, isRange)}
				data-range={isRange ? '' : undefined}
				onPointerDown={onTrackPointerDown}
				onKeyDown={onTrackKeyDown}
				role={isRange ? 'group' : undefined}
				aria-label={isRange ? (ariaLabel ?? t('slider.ariaLabel')) : undefined}
			>
				<div className={styles.bar} />
				{values.map((item, index) => (
					<div
						key={index}
						className={cn(focusRing.ring, styles.handle)}
						data-thumb={index}
						role='slider'
						aria-orientation='horizontal'
						tabIndex={isInteractive ? 0 : -1}
						aria-valuemin={index === 0 ? min : values[0]}
						aria-valuemax={isRange && index === 0 ? values[1] : max}
						aria-valuenow={item}
						aria-label={
							isRange
								? t(index === 0 ? 'slider.from' : 'slider.to')
								: (ariaLabel ?? t('slider.ariaLabel'))
						}
						aria-disabled={disabled || undefined}
						aria-readonly={isReadOnly || undefined}
					>
						{showValues && (
							<span className={styles.tooltip}>
								{item}
							</span>
						)}
					</div>
				))}
			</div>
		</div>
	);
};
