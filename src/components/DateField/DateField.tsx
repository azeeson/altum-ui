import type {DateFieldProps} from './DateField.types';
export type {DateFieldProps} from './DateField.types';

import {useState} from 'react';
import {Calendar} from '../Calendar/Calendar';
import {IconCalendar} from '../../icons/icons/IconCalendar';
import {MaskedPickerField} from '../internal/MaskedPickerField/MaskedPickerField';
import {formatDateToDigits, parseDigitsToDate} from '../../core/utils/date';
import {useLocale} from '../../locales/localeContext';
import {calendarRu as ru_calendar} from '../../locales/domains/dates';

const localeFallback = {
	calendar: ru_calendar,
};

/**
 * Поле даты с маской ввода и календарём в нативном popover.
 * На узком экране панель становится нижней шторкой силами CSS.
 *
 * @component
 * @example
 * <DateField label="Дата рождения" value={date} onChangeValue={setDate} />
 */
export function DateField({
	value,
	onChange,
	onChangeValue,
	width = 'full',
	onClear,
	...props
}: DateFieldProps) {
	const {t} = useLocale(localeFallback);
	const [viewDate, setViewDate] = useState(() => value ?? new Date());
	const change = (next: Date | undefined) => {
		onChangeValue(next);
		if (next) setViewDate(next);
	};

	return (
		<MaskedPickerField
			{...props}
			value={value}
			onChange={onChange}
			onChangeValue={change}
			width={width}
			mask='99.99.9999'
			icon={<IconCalendar />}
			iconLabel={t('calendar.openCalendar')}
			align='start'
			format={formatDateToDigits}
			parse={parseDigitsToDate}
			emptyValue={undefined}
			onClear={onClear}
			renderPicker={({close, commit}) => (
				<Calendar.Provider
					value={value}
					viewDate={viewDate}
					onViewDateChange={setViewDate}
					onChangeValue={(next) => {
						if (!(next instanceof Date)) return;
						commit(next);
						close();
					}}
				>
					<Calendar.Root>
						<Calendar.Header>
							<Calendar.Nav direction='prev' />
							<Calendar.Title />
							<Calendar.Nav direction='next' />
						</Calendar.Header>
						<Calendar.Body />
					</Calendar.Root>
				</Calendar.Provider>
			)}
		/>
	);
}
