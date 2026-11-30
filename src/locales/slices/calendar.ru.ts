import {getCalendarLabels} from '../calendarIntl';

export const ruSlice = {
	get months() {
		return getCalendarLabels('ru', 'months');
	},
	get monthsShort() {
		return getCalendarLabels('ru', 'monthsShort');
	},
	get weekdaysShort() {
		return getCalendarLabels('ru', 'weekdaysShort');
	},
	prevMonth: 'Предыдущий месяц',
	nextMonth: 'Следующий месяц',
	prevYear: 'Предыдущий год',
	nextYear: 'Следующий год',
	prevYears: 'Предыдущие годы',
	nextYears: 'Следующие годы',
	selectYear: 'Выбрать год, сейчас {year}',
	selectMonth: 'Выбрать месяц, сейчас {month}',
	monthsOfYear: 'Месяцы {year}',
	yearsRange: 'Годы {start}–{end}',
} as const;
