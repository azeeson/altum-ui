import type {
	ChangeEventHandler,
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
	/** Нативное событие `change` range-input. */
	onChange?: ChangeEventHandler<HTMLInputElement>;
	/** Корень. */
	rootRef?: Ref<HTMLDivElement>;
};

type SliderSingleValueProps = {
	value: number;
	defaultValue?: number;
	onChangeValue: (value: number) => void;
} | {
	value?: undefined;
	defaultValue?: number;
	onChangeValue?: (value: number) => void;
};

/**
 * Одиночный ползунок: `value` / `defaultValue` — число.
 */
export type SliderSingleProps = SliderSharedProps & SliderSingleValueProps;

type SliderRangeValueProps = {
	value: RangeValue;
	defaultValue?: RangeValue;
	onChangeValue: (value: RangeValue) => void;
} | {
	value?: undefined;
	defaultValue?: RangeValue;
	onChangeValue?: (value: RangeValue) => void;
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
