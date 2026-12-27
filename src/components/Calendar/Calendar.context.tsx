import {createContext, useMemo, useState} from 'react';
import {getCtx} from '../../core/utils/bundle';
import {useControlledStateWithCallback} from '../../hooks/useControlledState';
import {useLocale} from '../../locales/localeContext';
import type {TranslateFn} from '../../locales/translate';
import type {Messages} from '../../locales/types';
import {calendarRu as ru_calendar} from '../../locales/domains/dates';
import {
	type CalendarProviderProps,
	type CalendarViewMode,
	type CalendarContextValue,
	type DateRangeValue,
	YEARS_PER_PAGE,
} from './Calendar.types';

export type {
	CalendarViewMode,
	CalendarSelectionMode,
	CalendarDayCellRenderProps,
	CalendarContextValue,
} from './Calendar.types';

const localeFallback = {
	calendar: ru_calendar,
};

type CalendarStore = CalendarContextValue & {
	calendar: Messages['calendar'];
	t: TranslateFn;
};

const CalendarContext = createContext<CalendarStore | null>(null);

export function useCalendarContext(component: string): CalendarStore {
	return getCtx(
		CalendarContext,
		`${component} должен использоваться внутри Calendar.Provider`,
	);
}

function getYearPageStart(year: number): number {
	return Math.floor(year / YEARS_PER_PAGE) * YEARS_PER_PAGE;
}

const EMPTY_RANGE: DateRangeValue = {};

function isDateRangeValue(value: Date | DateRangeValue | undefined): value is DateRangeValue {
	return value != null && !(value instanceof Date);
}

export const CalendarProvider = ({
	selectionMode = 'single',
	value,
	onChangeValue,
	viewDate: controlledViewDate,
	onViewDateChange,
	renderDayCell,
	loading = false,
	children,
}: CalendarProviderProps) => {
	const {messages, t} = useLocale(localeFallback);
	const rangeValue = selectionMode === 'range' && isDateRangeValue(value) ? value : EMPTY_RANGE;
	const singleValue = selectionMode === 'single' && value instanceof Date ? value : undefined;
	const initialView = controlledViewDate
		?? singleValue
		?? rangeValue.end
		?? rangeValue.start
		?? new Date();
	const [viewDate, setViewDate] = useControlledStateWithCallback(
		controlledViewDate,
		initialView,
		onViewDateChange,
	);
	const [view, setViewMode] = useState<CalendarViewMode>('days');
	const [yearPageStart, setYearPageStart] = useState(() =>
		getYearPageStart(initialView.getFullYear()));

	const year = viewDate.getFullYear();
	const month = viewDate.getMonth();
	const singleTime = singleValue?.getTime() ?? null;
	const viewTime = viewDate.getTime();
	const rangeStartTime = rangeValue.start?.getTime() ?? null;
	const rangeEndTime = rangeValue.end?.getTime() ?? null;

	const store = useMemo<CalendarStore>(() => {
		const handleChange = (date: Date) => onChangeValue?.(date);
		const handleRangeChange = (range: DateRangeValue) => onChangeValue?.(range);
		const shiftView = (delta: number) => {
			if (view === 'days') {
				setViewDate(new Date(year, month + delta, 1));
				return;
			}
			if (view === 'months') {
				const next = new Date(year + delta, month, 1);
				setViewDate(next);
				setYearPageStart(getYearPageStart(next.getFullYear()));
				return;
			}
			setYearPageStart((current) => current + delta * YEARS_PER_PAGE);
		};
		const setView = (mode: CalendarViewMode) => {
			if (mode === 'years') setYearPageStart(getYearPageStart(year));
			setViewMode(mode);
		};
		const selectMonth = (monthIndex: number) => {
			setViewDate(new Date(year, monthIndex, 1));
			setViewMode('days');
		};
		const selectYear = (nextYear: number) => {
			setViewDate(new Date(nextYear, month, 1));
			setYearPageStart(getYearPageStart(nextYear));
			setViewMode('months');
		};
		return {
			selectionMode,
			value: singleValue,
			onChange: handleChange,
			rangeValue,
			onRangeChange: handleRangeChange,
			viewDate,
			year,
			month,
			view,
			setView,
			yearPageStart,
			setViewDate,
			shiftView,
			selectMonth,
			selectYear,
			renderDayCell,
			loading,
			calendar: messages.calendar,
			t,
		};
	// singleTime / viewTime / range*Time заменяют Date: тот же момент не пересобирает store.
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [
		selectionMode,
		singleTime,
		viewTime,
		rangeStartTime,
		rangeEndTime,
		year,
		month,
		view,
		yearPageStart,
		renderDayCell,
		loading,
		messages,
		t,
		onChangeValue,
		setViewDate,
	]);

	return (
		<CalendarContext.Provider value={store}>
			{children}
		</CalendarContext.Provider>
	);
};
