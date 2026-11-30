import type {DateFieldProps} from './DateField.types';
export type {DateFieldProps} from './DateField.types';

import {useState} from 'react';
import {Calendar} from '../Calendar/Calendar';
import {IconCalendar} from '../../icons/icons/IconCalendar';
import {MaskedPickerField} from '../internal/MaskedPickerField/MaskedPickerField';
import {formatDateToDigits, parseDigitsToDate} from '../../core/utils/date';
import styles from './DateField.module.css';

/**
 * Поле даты с маской ввода и календарём в нативном popover.
 * На узком экране панель становится нижней шторкой силами CSS.
 *
 * @component
 * @example
 * <DateField label="Дата рождения" value={date} onChange={setDate} />
 */
export function DateField({
	value,
	onChange,
	width = 'md',
	onClear,
	...props
}: DateFieldProps) {
	const [viewDate, setViewDate] = useState(() => value ?? new Date());
	const change = (next: Date | undefined) => {
		onChange(next);
		if (next) setViewDate(next);
	};

	return (
		<MaskedPickerField
			{...props}
			value={value}
			onChange={change}
			width={width}
			mask='99.99.9999'
			icon={<IconCalendar />}
			align='start'
			hostClassName={styles.host}
			format={formatDateToDigits}
			parse={parseDigitsToDate}
			emptyValue={undefined}
			onClear={onClear ? () => {
				change(undefined);
				onClear();
			} : undefined}
			renderPicker={({close, commit}) => (
				<Calendar.Provider
					value={value}
					viewDate={viewDate}
					onViewDateChange={setViewDate}
					onChange={(next) => {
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
