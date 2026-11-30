import {addDays, compareDay, getWeekStart, isSameDay, startOfDay} from '../../core/utils/date';
import type {DateRangeValue} from './Calendar.types';

export {addDays, compareDay, getWeekStart, isSameDay, startOfDay};
export {
	buildDayStrip,
	isToday,
	weekdayLabelFor,
	weekdayLabels,
} from '../internal/CalendarGrid/CalendarGrid';

export type {CalendarDayCell, DateRangeValue} from './Calendar.types';

/** Дата строго между start и end (не включая концы). */
export function isDateInRange(date: Date, start?: Date, end?: Date): boolean {
	if (!start || !end) return false;
	return compareDay(date, start) > 0 && compareDay(date, end) < 0;
}

/**
 * Следующий диапазон при клике по дню в mode=range:
 * нет start / есть полный диапазон → новый start;
 * есть только start → end (с авто-свапом, если раньше start).
 */
export function selectNextRange(
	current: DateRangeValue,
	clicked: Date,
): DateRangeValue {
	const day = startOfDay(clicked);
	if (!current.start || (current.start && current.end)) {
		return {
			start: day,
			end: undefined
		};
	}
	if (compareDay(day, current.start) < 0) {
		return {
			start: day,
			end: startOfDay(current.start)
		};
	}
	return {
		start: startOfDay(current.start),
		end: day
	};
}

/**
 * Подпись «месяц год» из локализованных названий месяцев
 * (`useLocale().messages.calendar.months`).
 */
export function formatMonthYear(
	date: Date,
	months: readonly string[],
): string {
	return `${months[date.getMonth()] ?? ''} ${date.getFullYear()}`;
}
