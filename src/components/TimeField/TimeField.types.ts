import {MaskedFieldProps} from '../MaskedField/MaskedField';

/**
 * Свойства `TimeField` (поле с маской HH:MM).
 */
export interface TimeFieldProps extends Omit<MaskedFieldProps, 'mask'> {
	/** Время в формате `HH:mm` или `HH:mm:ss`. */
	value: string;
	/** Время в формате `HH:mm` или `HH:mm:ss`. */
	onChangeValue: (value: string) => void;
	/** Зацикливать прокрутку на границах часов и минут. */
	loop?: boolean;
	/** Показывать три строки без пустых распорок над первым и под последним пунктом. */
	compact?: boolean;
	/** Шаг значений минут; неположительные и нечисловые значения приводятся к 1. */
	minuteStep?: number;
}
