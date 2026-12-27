import type React from 'react';

export interface CalendarDayCell {
	day: number;
	isEmpty: boolean;
	date: Date | null;
}

/**
 * Диапазон дат для режима `Calendar` / `DateRangeField`.
 */
export interface DateRangeValue {
	start?: Date;
	end?: Date;
}

/** Событие планировщика: all-day или с временем. `end` — exclusive. */
export interface CalendarScheduleEvent {
	id: string;
	title: string;
	start: Date;
	/** Exclusive конец интервала. */
	end: Date;
	allDay?: boolean;
	color?: string;
}

export type CalendarViewMode = 'days' | 'months' | 'years';

export type CalendarSelectionMode = 'single' | 'range';

export interface CalendarDayCellRenderProps {
	date: Date;
	day: number;
	isSelected: boolean;
	isToday: boolean;
	rangeStart?: boolean;
	rangeEnd?: boolean;
	inRange?: boolean;
}

export interface CalendarProviderProps {
	/** Режим выбора. @default 'single' */
	selectionMode?: CalendarSelectionMode;
	/** Дата или диапазон — в зависимости от `selectionMode`. */
	value?: Date | DateRangeValue;
	onChangeValue?: (value: Date | DateRangeValue) => void;
	viewDate?: Date;
	onViewDateChange?: (date: Date) => void;
	renderDayCell?: (props: CalendarDayCellRenderProps) => React.ReactNode;
	/** Показать Skeleton вместо сетки. @default false */
	loading?: boolean;
	children: React.ReactNode;
}

export type CalendarRootProps = React.ComponentPropsWithoutRef<'div'> & {
	rootRef?: React.Ref<HTMLDivElement>;
};

export type CalendarHeaderProps = React.ComponentPropsWithoutRef<'div'> & {
	rootRef?: React.Ref<HTMLDivElement>;
};

export type CalendarTitleProps = React.ComponentPropsWithoutRef<'span'> & {
	rootRef?: React.Ref<HTMLSpanElement>;
};

export interface CalendarNavProps extends Omit<React.ComponentPropsWithoutRef<'button'>, 'direction'> {
	direction: 'prev' | 'next';
	rootRef?: React.Ref<HTMLButtonElement>;
}

export interface CalendarBodyProps extends React.ComponentPropsWithoutRef<'div'> {
	rootRef?: React.Ref<HTMLDivElement>;
	renderDayCell?: (props: CalendarDayCellRenderProps) => React.ReactNode;
}

export type CalendarContextValue = {
	selectionMode: CalendarSelectionMode;
	value?: Date;
	onChange: (date: Date) => void;
	rangeValue: DateRangeValue;
	onRangeChange?: (range: DateRangeValue) => void;
	viewDate: Date;
	year: number;
	month: number;
	view: CalendarViewMode;
	setView: (mode: CalendarViewMode) => void;
	yearPageStart: number;
	setViewDate: (date: Date) => void;
	shiftView: (delta: number) => void;
	selectMonth: (monthIndex: number) => void;
	selectYear: (year: number) => void;
	renderDayCell?: (props: CalendarDayCellRenderProps) => React.ReactNode;
	loading?: boolean;
};

export const YEARS_PER_PAGE = 20;
