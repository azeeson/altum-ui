import type {TimeFieldProps} from './TimeField.types';
export type {TimeFieldProps} from './TimeField.types';

import {IconClock} from '../../icons/icons/IconClock';
import {MaskedPickerField} from '../internal/MaskedPickerField/MaskedPickerField';
import {WheelTimePicker, type TimeValue} from '../WheelTimePicker';
import {formatHHmm} from '../../core/utils/date';
import styles from './TimeField.module.css';

const isClock = (hours: number, minutes: number) => (
	Number.isInteger(hours)
	&& Number.isInteger(minutes)
	&& hours >= 0 && hours <= 23
	&& minutes >= 0 && minutes <= 59
);

const parseDigitsToTime = (digits: string) => {
	if (digits.length !== 4) return;
	const hours = +digits.slice(0, 2);
	const minutes = +digits.slice(2);
	return isClock(hours, minutes) ? formatHHmm(hours, minutes) : undefined;
};

const parseTime = (value: string): TimeValue | null => {
	const [hours, minutes] = value.split(':').map(Number);
	if (!isClock(hours, minutes)) return null;
	return {
		hours,
		minutes,
	};
};

const formatTimeDigits = (value: string) => value.replace(/\D/g, '');

/**
 * Поле времени (маска HH:MM) с барабанами в нативном `Popover`.
 * Значение — строка вида `09:30`. На узком экране панель — нижняя шторка (CSS).
 *
 * @component
 * @example
 * <TimeField label="Начало" value={time} onChange={setTime} />
 */
export function TimeField({value, onChange, ...props}: TimeFieldProps) {
	return (
		<MaskedPickerField
			{...props}
			value={value}
			onChange={onChange}
			mask='99:99'
			icon={<IconClock />}
			align='end'
			hostClassName={styles.host}
			format={formatTimeDigits}
			parse={parseDigitsToTime}
			emptyValue=''
			trackOpen
			renderPicker={({open, commit}) => (
				<WheelTimePicker
					active={open}
					value={parseTime(value)}
					onChange={(next) => commit(formatHHmm(next.hours, next.minutes))}
				/>
			)}
		/>
	);
}
