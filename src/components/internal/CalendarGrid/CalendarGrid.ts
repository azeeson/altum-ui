import type {KeyboardEvent} from 'react';
import {
	addDays,
	compareDay,
	getWeekStart,
	isSameDay,
	startOfDay,
	type WeekStartsOn,
} from '../../../core/utils/date';
import {
	handleGridFocusKeyDown,
	handleRovingFocusKeyDown,
} from '../../../core/utils/keyboard';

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
	let firstFocused = false;
	let emptyIndex = 0;

	return (monthGrid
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
		const focused = roving && (selectedCell || (!focusDate && !firstFocused && inMonth));
		firstFocused ||= focused;

		return [
			{
				date,
				key: calendarDateKey(date),
				dateValue: date.toISOString(),
				day: date.getDate(),
				isToday: isSameDay(date, today),
				isSelected: selectedCell,
				inRange: !!(range?.start && range.end
				&& compareDay(date, range.start) > 0 && compareDay(date, range.end) < 0),
				inMonth,
				rangeStart,
				rangeEnd,
				disabled: !inMonth && outside === 'disabled',
				tabIndex: roving ? (focused ? 0 : -1) : undefined,
			}
		];
	}));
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

	const options = Array.from(
		event.currentTarget.querySelectorAll<HTMLElement>('[role="option"]'),
	);
	const index = options.indexOf(document.activeElement as HTMLElement);
	handleRovingFocusKeyDown(event, {
		currentIndex: index,
		length: options.length,
		orientation: 'horizontal',
		onMove: (nextIndex) => {
			const current = options[index];
			const next = options[nextIndex];
			if (!current || !next) return;
			current.tabIndex = -1;
			next.tabIndex = 0;
			next.focus();
		},
	});
}
