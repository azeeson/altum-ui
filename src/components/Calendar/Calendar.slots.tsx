import type {MouseEvent, Ref} from 'react';
import {PeriodHeader, PeriodHeaderNavButton} from '../../base/PeriodHeader';
import {Button} from '../Button/Button';
import {cn} from '../../core/utils/cn';
import {useCalendarContext} from './Calendar.context';
import {Skeleton} from '../Skeleton/Skeleton';
import {CalendarDaysPanel, CalendarPeriodPanel} from './Calendar.views';
import {
	type CalendarBodyProps,
	type CalendarHeaderProps,
	type CalendarNavProps,
	type CalendarRootProps,
	type CalendarTitleProps,
	type CalendarViewMode,
	YEARS_PER_PAGE,
} from './Calendar.types';
import chrome from '../../styles/calendarChrome.module.css';
import styles from './Calendar.module.css';

const stopCalendarBubble = (event: MouseEvent<HTMLElement>) => {
	event.stopPropagation();
};

export const CalendarRoot = ({
	className,
	children,
	onClick,
	rootRef,
	...rest
}: CalendarRootProps) => {
	const {view, year, month} = useCalendarContext('Calendar.Root');

	return (
		<div
			{...rest}
			ref={rootRef}
			className={cn(styles.calendar, className)}
			data-view={view}
			data-month={month}
			data-year={year}
			onClick={(event) => {
				onClick?.(event);
				if (!event.defaultPrevented) stopCalendarBubble(event);
			}}
		>
			{children}
		</div>
	);
};

export const CalendarHeader = ({
	className,
	children,
	rootRef,
	title,
	...rest
}: CalendarHeaderProps) => (
	<PeriodHeader
		{...rest}
		rootRef={rootRef}
		rootTitle={title}
		className={cn(chrome.header, styles.calendarHeader, className)}
	>
		{children ?? null}
	</PeriodHeader>
);

export const CalendarTitle = ({
	className,
	rootRef,
	...rest
}: CalendarTitleProps) => {
	const {calendar, t, year, month, view, yearPageStart, setView} = useCalendarContext('Calendar.Title');
	const monthName = calendar.months[month] ?? '';
	const titleButton = (label: string | number, mode: CalendarViewMode, aria: string) => (
		<Button
			type='button'
			tone='neutral'
			appearance='ghost'
			size='sm'
			className={styles.calendarTitleButton}
			onClick={() => setView(mode)}
			aria-label={aria}
		>
			{label}
		</Button>
	);

	return (
		<span
			ref={rootRef}
			className={cn(styles.calendarTitle, className)}
			data-view={view}
			{...rest}
		>
			{view === 'years' && `${yearPageStart} – ${yearPageStart + YEARS_PER_PAGE - 1}`}
			{view === 'months' && titleButton(year, 'years', t('calendar.selectYear', {year}))}
			{view === 'days' && (
				<>
					{titleButton(monthName, 'months', t('calendar.selectMonth', {month: monthName}))}
					{titleButton(year, 'years', t('calendar.selectYear', {year}))}
				</>
			)}
		</span>
	);
};

export const CalendarNav = ({
	direction,
	className,
	'aria-label': ariaLabel,
	onClick,
	rootRef,
	...rest
}: CalendarNavProps) => {
	const {calendar, view, shiftView} = useCalendarContext('Calendar.Nav');
	const isPrev = direction === 'prev';
	const defaultLabel = view === 'days'
		? (isPrev ? calendar.prevMonth : calendar.nextMonth)
		: view === 'months'
			? (isPrev ? calendar.prevYear : calendar.nextYear)
			: (isPrev ? calendar.prevYears : calendar.nextYears);

	return (
		<PeriodHeaderNavButton
			rootRef={rootRef as Ref<HTMLButtonElement | HTMLAnchorElement>}
			direction={direction}
			className={className}
			onClick={(event) => {
				onClick?.(event);
				if (!event.defaultPrevented) shiftView(isPrev ? -1 : 1);
			}}
			label={ariaLabel ?? defaultLabel}
			{...rest}
		/>
	);
};

export const CalendarBody = ({
	className,
	renderDayCell: renderDayCellProp,
	rootRef,
	...rest
}: CalendarBodyProps) => {
	const {
		view,
		renderDayCell: renderDayCellFromContext,
		loading,
	} = useCalendarContext('Calendar.Body');
	const renderDayCell = renderDayCellProp ?? renderDayCellFromContext;

	if (loading) {
		return (
			<div
				{...rest}
				ref={rootRef}
				className={className}
				aria-busy
			>
				<Skeleton
					variant='table'
					rows={6}
					columns={7}
				/>
			</div>
		);
	}

	if (view === 'days') {
		return (
			<CalendarDaysPanel
				rootRef={rootRef}
				className={className}
				renderDayCell={renderDayCell}
				{...rest}
			/>
		);
	}
	return (
		<CalendarPeriodPanel
			rootRef={rootRef}
			className={className}
			{...rest}
		/>
	);
};
