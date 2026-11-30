import {getCalendarLabels} from '../calendarIntl';

export const enSlice = {
	get months() {
		return getCalendarLabels('en', 'months');
	},
	get monthsShort() {
		return getCalendarLabels('en', 'monthsShort');
	},
	get weekdaysShort() {
		return getCalendarLabels('en', 'weekdaysShort');
	},
	prevMonth: 'Previous month',
	nextMonth: 'Next month',
	prevYear: 'Previous year',
	nextYear: 'Next year',
	prevYears: 'Previous years',
	nextYears: 'Next years',
	selectYear: 'Select year, currently {year}',
	selectMonth: 'Select month, currently {month}',
	monthsOfYear: 'Months {year}',
	yearsRange: 'Years {start}–{end}',
};
