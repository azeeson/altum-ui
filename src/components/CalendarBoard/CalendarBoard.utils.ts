import {startOfDay} from '../Calendar/Calendar.utils';

export {
	buildMonthWeeks,
	calendarDateKey,
} from '../internal/CalendarGrid/CalendarGrid';

/** Число календарных дней в полуинтервале [start, end). */
function calendarDaySpan(start: Date, end: Date): number {
	const a = startOfDay(start).getTime();
	const b = startOfDay(end).getTime();
	return Math.max(0, Math.round((b - a) / (24 * 60 * 60 * 1000)));
}

/**
 * Проверяет, занимает ли интервал более одного календарного дня.
 * Границы нормализуются к полуночи; `end` — exclusive (как у all-day событий).
 *
 * @param start - Начало интервала.
 * @param end - Exclusive конец интервала.
 * @returns `true`, если span ≥ 2 календарных дня.
 */
export function isMultiDayTask(start: Date, end: Date): boolean {
	return calendarDaySpan(start, end) > 1;
}
