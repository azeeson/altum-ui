import type {TimeFieldProps} from './TimeField.types';
export type {TimeFieldProps} from './TimeField.types';

import {IconClock} from '../../icons/icons/IconClock';
import {MaskedPickerField} from '../internal/MaskedPickerField/MaskedPickerField';
import {WheelTimePicker} from '../WheelTimePicker';
import {formatHHmm} from '../../core/utils/date';
import {formatTimeDigits, parseTimeDigits, parseTimeValue} from '../../core/utils/time';
import {useLocale} from '../../locales/localeContext';
import {timeFieldRu as ru_timeField} from '../../locales/domains/dates';

const localeFallback = {
	timeField: ru_timeField,
};

const parseDigitsToTime = (digits: string) => {
	const parsed = parseTimeDigits(digits);
	return parsed ? formatHHmm(parsed.hours, parsed.minutes) : undefined;
};

/**
 * Поле времени (маска HH:MM) с барабанами в нативном `Popover`.
 * Значение — строка вида `09:30`. На узком экране панель — нижняя шторка (CSS).
 * Полный ввод вне 00:00–23:59 остаётся в поле и показывается ошибкой, не подменяя `value`.
 *
 * @component
 * @example
 * <TimeField label="Начало" value={time} onChangeValue={setTime} />
 */
export function TimeField({
	value,
	onChange,
	onChangeValue,
	loop,
	compact,
	minuteStep,
	...props
}: TimeFieldProps) {
	const {t} = useLocale(localeFallback);
	return (
		<MaskedPickerField
			{...props}
			value={value}
			onChange={onChange}
			onChangeValue={onChangeValue}
			mask='99:99'
			icon={<IconClock />}
			iconLabel={t('timeField.openPicker')}
			align='start'
			format={formatTimeDigits}
			parse={parseDigitsToTime}
			emptyValue=''
			rejectedError={t('timeField.rangeError')}
			trackOpen
			renderPicker={({open, commit}) => (
				<WheelTimePicker
					active={open}
					loop={loop}
					compact={compact}
					minuteStep={minuteStep}
					value={parseTimeValue(value)}
					onChangeValue={(next) => commit(formatHHmm(next.hours, next.minutes))}
				/>
			)}
		/>
	);
}
