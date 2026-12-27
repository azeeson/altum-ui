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

import type {ChangeEvent, CSSProperties, PointerEvent} from 'react';
import {useControlledState} from '../../hooks/useControlledState';
import styles from './Slider.module.css';
import {cn} from '../../core/utils/cn';
import {clamp, roundToStep, unitRatio} from '../../core/utils/math';
import {getFormControlState} from '../../core/utils/form';
import {useLocale} from '../../locales/localeContext';
import {sliderRu as ru_slider} from '../../locales/domains/fields';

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

/** Клавиши, которые нативный range меняет сам; при readonly их гасим. */
const RANGE_KEYS = new Set([
	'ArrowLeft',
	'ArrowRight',
	'ArrowUp',
	'ArrowDown',
	'Home',
	'End',
	'PageUp',
	'PageDown',
]);

const blockReadOnlyRangeKey = (event: {
	key: string;
	preventDefault: () => void
}) => {
	if (RANGE_KEYS.has(event.key)) event.preventDefault();
};

/**
 * Ползунок: одно значение или диапазон «от–до» (два thumb).
 *
 * Режим определяется типом `value ?? defaultValue` (`number` | `[number, number]`).
 * Без `value` используется внутреннее состояние с начальным `defaultValue`.
 * Ползунки — нативные `<input type="range">`: перетаскивание, клавиатура и touch работают на платформе.
 * В DOM пишутся доли `--local-ratio` (0…1); ширину/сдвиг считает CSS.
 * `onChangeValue` — при перетаскивании, по клику в трек и с клавиатуры.
 *
 * @component
 * @example
 * <Slider value={volume} onChangeValue={setVolume} />
 * @example
 * <Slider value={range} onChangeValue={setRange} min={0} max={1000} step={10} />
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
	onChangeValue,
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

	const commitValue = (next: number[]) => {
		if (!isInteractive) return;
		if (isRange) {
			const low = clamp(Math.min(next[0], next[1]), min, max);
			const high = clamp(Math.max(next[0], next[1]), min, max);
			const nextValue: RangeValue = [low, high];
			setValue(nextValue);
			(onChangeValue as ((value: RangeValue) => void) | undefined)?.(nextValue);
			return;
		}
		const nextValue = clamp(next[0], min, max);
		setValue(nextValue);
		(onChangeValue as ((value: number) => void) | undefined)?.(nextValue);
	};

	const changeValue = (event: ChangeEvent<HTMLInputElement>) => {
		if (!isInteractive) return;
		onChange?.(event);
		const next = Number(event.currentTarget.value);
		if (!isRange) {
			commitValue([next]);
			return;
		}
		const index = Number(event.currentTarget.dataset.thumb);
		if (index === 0) {
			commitValue([Math.min(next, values[1]), values[1]]);
		} else {
			commitValue([values[0], Math.max(next, values[0])]);
		}
	};

	const onTrackPointerDown = (event: PointerEvent<HTMLDivElement>) => {
		if (!isInteractive || event.target !== event.currentTarget) return;
		const rect = event.currentTarget.getBoundingClientRect();
		const ratio = clamp((event.clientX - rect.left) / (rect.width || 1), 0, 1);
		const next = clamp(roundToStep(min + ratio * (max - min), step, min), min, max);
		if (!isRange) {
			commitValue([next]);
			return;
		}
		const closerToStart = Math.abs(next - values[0]) <= Math.abs(next - values[1]);
		commitValue(closerToStart ? [next, values[1]] : [values[0], next]);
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
				className={styles.track}
				style={trackRatioVars(ratios, isRange)}
				data-range={isRange ? '' : undefined}
				onPointerDown={onTrackPointerDown}
				role={isRange ? 'group' : undefined}
				aria-label={isRange ? (ariaLabel ?? t('slider.ariaLabel')) : undefined}
			>
				<div className={styles.bar} />
				{values.map((item, index) => (
					<input
						key={index}
						type='range'
						className={styles.rangeInput}
						data-thumb={isRange ? index : undefined}
						min={min}
						max={max}
						step={step}
						value={item}
						disabled={disabled}
						aria-readonly={isReadOnly || undefined}
						aria-orientation='horizontal'
						aria-valuemin={min}
						aria-valuemax={max}
						aria-valuenow={item}
						aria-label={
							isRange
								? t(index === 0 ? 'slider.from' : 'slider.to')
								: (ariaLabel ?? t('slider.ariaLabel'))
						}
						onChange={changeValue}
						onKeyDown={isReadOnly ? blockReadOnlyRangeKey : undefined}
					/>
				))}
				{showValues && values.map((item, index) => (
					<span
						key={index}
						className={styles.tooltip}
						data-thumb={isRange ? index : undefined}
						aria-hidden='true'
					>
						{item}
					</span>
				))}
			</div>
		</div>
	);
};
