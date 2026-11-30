import {createContext, useCallback, useMemo, useState} from 'react';
import {getCtx} from '../../core/utils/bundle';
import {useLocale} from '../../locales/localeContext';
import type {TranslateFn} from '../../locales/translate';
import type {Messages} from '../../locales/types';
import {ruSlice as ru_calendar} from '../../locales/slices/calendar.ru';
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
	onChange,
	viewDate: controlledViewDate,
	onViewDateChange,
	renderDayCell,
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
	const [internalViewDate, setInternalViewDate] = useState(initialView);
	const [view, setViewMode] = useState<CalendarViewMode>('days');
	const [yearPageStart, setYearPageStart] = useState(() =>
		getYearPageStart(initialView.getFullYear()));

	const viewDate = controlledViewDate ?? internalViewDate;
	const year = viewDate.getFullYear();
	const month = viewDate.getMonth();

	const isViewDateControlled = controlledViewDate !== undefined;
	const setViewDate = useCallback((date: Date) => {
		if (!isViewDateControlled) setInternalViewDate(date);
		onViewDateChange?.(date);
	}, [isViewDateControlled, onViewDateChange]);
	const handleChange = useCallback((date: Date) => onChange?.(date), [onChange]);
	const handleRangeChange = useCallback((range: DateRangeValue) => onChange?.(range), [onChange]);
	const shiftView = useCallback((delta: number) => {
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
	}, [
		month,
		setViewDate,
		view,
		year,
	]);
	const setView = useCallback((mode: CalendarViewMode) => {
		if (mode === 'years') setYearPageStart(getYearPageStart(year));
		setViewMode(mode);
	}, [year]);
	const selectMonth = useCallback((monthIndex: number) => {
		setViewDate(new Date(year, monthIndex, 1));
		setViewMode('days');
	}, [setViewDate, year]);
	const selectYear = useCallback((nextYear: number) => {
		setViewDate(new Date(nextYear, month, 1));
		setYearPageStart(getYearPageStart(nextYear));
		setViewMode('months');
	}, [month, setViewDate]);

	const singleTime = singleValue?.getTime() ?? null;
	const viewTime = viewDate.getTime();
	const rangeStartTime = rangeValue.start?.getTime() ?? null;
	const rangeEndTime = rangeValue.end?.getTime() ?? null;

	const store = useMemo<CalendarStore>(() => ({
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
		calendar: messages.calendar,
		t,
	// singleTime / viewTime / range*Time заменяют Date: тот же момент не пересобирает store.
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}), [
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
		messages,
		t,
		handleChange,
		handleRangeChange,
		selectMonth,
		selectYear,
		setView,
		setViewDate,
		shiftView,
	]);

	return (
		<CalendarContext.Provider value={store}>
			{children}
		</CalendarContext.Provider>
	);
};
