import {getCalendarLabels} from '../calendarIntl';

export const calendarRu = {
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
	openCalendar: 'Открыть календарь',
	monthsOfYear: 'Месяцы {year}',
	yearsRange: 'Годы {start}–{end}',
} as const;

export const calendarEn = {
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
	openCalendar: 'Open calendar',
	monthsOfYear: 'Months {year}',
	yearsRange: 'Years {start}–{end}',
};

export const dateRangeFieldRu = {
	label: 'Период',
	start: 'С',
	end: 'По',
	openCalendar: 'Открыть календарь',
	presetToday: 'Сегодня',
	presetWeek: '7 дней',
	presetMonth: 'Месяц',
	presetYear: 'Год',
} as const;

export const dateRangeFieldEn = {
	label: 'Period',
	start: 'From',
	end: 'To',
	openCalendar: 'Open calendar',
	presetToday: 'Today',
	presetWeek: '7 days',
	presetMonth: 'Month',
	presetYear: 'Year',
};

export const dayStripRu = {
	ariaLabel: 'Навигация по дням',
	prev: 'Предыдущий день',
	next: 'Следующий день',
	days: 'Дни',
} as const;

export const dayStripEn = {
	ariaLabel: 'Day navigation',
	prev: 'Previous day',
	next: 'Next day',
	days: 'Days',
};

export const timeFieldRu = {
	hours: 'Часы',
	minutes: 'Минуты',
	manualInput: 'Введите время',
	manualInputHint: 'Формат ЧЧ:ММ. Enter — применить, Escape — отменить.',
	manualInputFormatError: 'Введите четыре цифры времени в формате ЧЧ:ММ',
	rangeError: 'Введите время в диапазоне 00:00–23:59',
	minuteStepError: 'Минуты должны быть кратны {step}',
	openPicker: 'Открыть выбор времени',
} as const;

export const timeFieldEn = {
	hours: 'Hours',
	minutes: 'Minutes',
	manualInput: 'Enter time',
	manualInputHint: 'Use HH:MM. Enter applies the value; Escape cancels editing.',
	manualInputFormatError: 'Enter four time digits in HH:MM format',
	rangeError: 'Enter a time between 00:00 and 23:59',
	minuteStepError: 'Minutes must be a multiple of {step}',
	openPicker: 'Open time picker',
};
