import type {KeyboardEvent} from 'react';
import {
	addDays,
	getWeekStart,
	isDateInRange,
	isSameDay,
	startOfDay,
	type WeekStartsOn,
} from '../../../core/utils/date';
import {handleGridFocusKeyDown} from '../../../core/utils/keyboard';
import {handleRovingFocus} from '../../../core/utils/roving';

export type CalendarGridOutside = 'hidden' | 'visible' | 'disabled';

export type CalendarGridCell = {
	date: Date | null;
	key: string;
	dateValue?: string;
	day: number;
	isToday: boolean;
	isSelected: boolean;
	inRange: boolean;
	inMonth: boolean;
	rangeStart: boolean;
	rangeEnd: boolean;
	disabled: boolean;
	tabIndex?: 0 | -1;
};

type CalendarGridOptions = {
	viewDate: Date;
	weekStartsOn?: WeekStartsOn;
	daysCount?: number;
	outside?: CalendarGridOutside;
	selected?: Date;
	focusDate?: Date;
	range?: {
		start?: Date;
		end?: Date;
	};
	roving?: boolean;
};

export function isToday(date: Date): boolean {
	return isSameDay(date, new Date());
}

export function buildDayStrip(viewDate: Date, daysCount: number): Date[] {
	const start = startOfDay(viewDate);
	return Array.from({length: Math.max(1, daysCount)}, (_, index) => addDays(start, index));
}

export function buildMonthWeeks(viewDate: Date, weekStartsOn: WeekStartsOn = 1): Date[][] {
	const year = viewDate.getFullYear();
	const month = viewDate.getMonth();
	const first = startOfDay(new Date(year, month, 1));
	const last = startOfDay(new Date(year, month + 1, 0));
	let cursor = getWeekStart(first, weekStartsOn);
	const lastWeekStart = getWeekStart(last, weekStartsOn);
	const weeks: Date[][] = [];

	while (cursor.getTime() <= lastWeekStart.getTime()) {
		weeks.push(buildDayStrip(cursor, 7));
		cursor = addDays(cursor, 7);
	}

	return weeks;
}

export function calendarDateKey(date: Date): string {
	return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export function buildCalendarGrid({
	viewDate,
	weekStartsOn = 1,
	daysCount,
	outside = 'hidden',
	selected,
	focusDate = selected,
	range,
	roving = false,
}: CalendarGridOptions): CalendarGridCell[][] {
	const monthGrid = daysCount === undefined;
	const year = viewDate.getFullYear();
	const month = viewDate.getMonth();
	const today = new Date();
	let monthStarted = false;
	let emptyIndex = 0;

	const weeks = (monthGrid
		? buildMonthWeeks(viewDate, weekStartsOn)
		: [buildDayStrip(viewDate, daysCount)]
	).map((week) => week.flatMap<CalendarGridCell>((date) => {
		const inMonth = !monthGrid || (date.getFullYear() === year && date.getMonth() === month);
		if (!inMonth && outside === 'hidden') {
			if (monthStarted) return [];
			return [
				{
					date: null,
					key: `empty-${emptyIndex++}`,
					day: 0,
					isToday: false,
					isSelected: false,
					inRange: false,
					inMonth: false,
					rangeStart: false,
					rangeEnd: false,
					disabled: false,
				}
			];
		}

		monthStarted ||= inMonth;
		const rangeStart = !!(range?.start && isSameDay(range.start, date));
		const rangeEnd = !!(range?.end && isSameDay(range.end, date));
		const selectedCell = range
			? rangeStart || rangeEnd
			: !!(selected && isSameDay(selected, date));

		return [
			{
				date,
				key: calendarDateKey(date),
				dateValue: date.toISOString(),
				day: date.getDate(),
				isToday: isSameDay(date, today),
				isSelected: selectedCell,
				inRange: isDateInRange(date, range?.start, range?.end),
				inMonth,
				rangeStart,
				rangeEnd,
				disabled: !inMonth && outside === 'disabled',
				tabIndex: roving ? -1 : undefined,
			}
		];
	}));
	if (!roving) return weeks;
	const cells = weeks.flat();
	const focused = cells.find((cell) => (
		cell.date && !cell.disabled && focusDate && isSameDay(cell.date, focusDate)
	)) ?? cells.find((cell) => cell.date && cell.inMonth && !cell.disabled);
	if (focused) focused.tabIndex = 0;
	return weeks;
}

export function weekdayLabels(
	weekdays: readonly string[],
	weekStartsOn: WeekStartsOn = 1,
): string[] {
	return weekStartsOn === 1
		? [...weekdays]
		: [weekdays[6] ?? '', ...weekdays.slice(0, 6)];
}

export function weekdayLabelFor(
	date: Date,
	weekStartsOn: WeekStartsOn = 1,
	weekdays: readonly string[],
): string {
	const labels = weekdayLabels(weekdays, weekStartsOn);
	const index = weekStartsOn === 1
		? (date.getDay() === 0 ? 6 : date.getDay() - 1)
		: date.getDay();
	return labels[index] ?? '';
}

export function handleCalendarGridKeyDown(
	event: KeyboardEvent<HTMLElement>,
	mode: 'grid' | 'strip',
): void {
	if (mode === 'grid') {
		handleGridFocusKeyDown(event, 7);
		return;
	}

	handleRovingFocus(
		event,
		event.currentTarget,
		'[role="option"]',
		(_nextIndex, next) => {
			const options = Array.from(
				event.currentTarget.querySelectorAll<HTMLElement>('[role="option"]'),
			);
			options.forEach((option) => {
				option.tabIndex = option === next ? 0 : -1;
			});
		},
		{orientation: 'horizontal'},
	);
}
