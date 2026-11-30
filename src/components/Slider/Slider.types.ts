import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';

/** Пара значений для режима диапазона. */
export type RangeValue = [number, number];

type SliderSharedProps = Omit<ComponentPropsWithoutRef<'div'>, 'onChange' | 'defaultValue'> & {
	min?: number;
	max?: number;
	step?: number;
	disabled?: boolean;
	readOnly?: boolean;
	/** Показывать значения над ползунками. @default true */
	showValues?: boolean;
	/** Корень. */
	rootRef?: Ref<HTMLDivElement>;
};

type SliderSingleValueProps = {
	value: number;
	defaultValue?: number;
	onChange: (value: number) => void;
} | {
	value?: undefined;
	defaultValue?: number;
	onChange?: (value: number) => void;
};

/**
 * Одиночный ползунок: `value` / `defaultValue` — число.
 */
export type SliderSingleProps = SliderSharedProps & SliderSingleValueProps;

type SliderRangeValueProps = {
	value: RangeValue;
	defaultValue?: RangeValue;
	onChange: (value: RangeValue) => void;
} | {
	value?: undefined;
	defaultValue?: RangeValue;
	onChange?: (value: RangeValue) => void;
};

/**
 * Диапазон: `value` / `defaultValue` — `[from, to]`.
 */
export type SliderRangeProps = SliderSharedProps & SliderRangeValueProps;

/**
 * Свойства `Slider` — одиночный или диапазон (по типу `value ?? defaultValue`).
 * Без `value` компонент хранит состояние сам; начальное значение задаёт `defaultValue`.
 */
export type SliderProps = SliderSingleProps | SliderRangeProps;
