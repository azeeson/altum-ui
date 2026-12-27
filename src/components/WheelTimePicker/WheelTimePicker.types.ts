import type {ComponentPropsWithoutRef, Ref} from 'react';

/**
 * Разобранное время для попапов выбора.
 */
export type TimeValue = {
	hours: number;
	minutes: number;
};

/**
 * Контракт попапа времени: значение снаружи, изменения только через `onChangeValue`.
 */
export type TimePopupProps = {
	/** `null`, если черновик поля пустой или невалидный */
	value: TimeValue | null;
	onChangeValue: (next: TimeValue) => void;
};

/**
 * Свойства `WheelTimePicker`.
 */
export interface WheelTimePickerProps extends TimePopupProps,
	Omit<ComponentPropsWithoutRef<'div'>, 'onChange' | 'defaultValue'> {
	/** Панель открыта — программный скролл к `value` без smooth */
	active?: boolean;
	/** Зацикливать прокрутку на границах часов и минут. */
	loop?: boolean;
	/** Шаг значений минут; неположительные и нечисловые значения приводятся к 1. */
	minuteStep?: number;
	/** Не рендерить пустые распорки над первым и под последним пунктом. */
	compact?: boolean;
	/** DOM-узел барабанов. */
	rootRef?: Ref<HTMLDivElement>;
}
