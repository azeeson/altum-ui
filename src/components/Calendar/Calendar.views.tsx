import type {ComponentPropsWithoutRef, KeyboardEvent, MouseEvent, ReactNode, Ref} from 'react';
import {selectNextRange} from './Calendar.utils';
import {formatLocalDate, parseLocalDate} from '../../core/utils/date';
import {cn} from '../../core/utils/cn';
import {
	buildCalendarGrid,
	handleCalendarGridKeyDown,
	weekdayLabels,
} from '../internal/CalendarGrid/CalendarGrid';
import {useCalendarContext} from './Calendar.context';
import {type CalendarDayCellRenderProps, YEARS_PER_PAGE} from './Calendar.types';
import unstyled from '../../styles/unstyledControl.module.css';
import focusRing from '../../styles/focusRing.module.css';
import chrome from '../../styles/calendarChrome.module.css';
import styles from './Calendar.module.css';

type PeriodItem = {
	key: string | number;
	label: string | number;
	ariaLabel: string;
	selected: boolean;
	current: boolean;
	year?: number;
	monthIndex?: number;
};

const PeriodGrid = ({
	className,
	label,
	columnsClass,
	items,
	rootRef,
	onClick,
	...rest
}: {
	className?: string;
	label: string;
	columnsClass: string;
	items: PeriodItem[];
	rootRef?: Ref<HTMLDivElement>;
} & ComponentPropsWithoutRef<'div'>) => (
	<div
		ref={rootRef}
		{...rest}
		className={cn(styles.calendarPeriodGrid, columnsClass, className)}
		role='grid'
		aria-label={label}
		onClick={onClick}
	>
		{items.map((item) => (
			<button
				key={item.key}
				type='button'
				role='gridcell'
				className={cn(unstyled.control, focusRing.inset, chrome.cell, styles.periodCell)}
				data-selected={item.selected ? '' : undefined}
				data-today={item.current ? '' : undefined}
				data-year={item.year}
				data-index={item.monthIndex}
				aria-selected={item.selected}
				aria-label={item.ariaLabel}
			>
				{item.label}
			</button>
		))}
	</div>
);

export const CalendarDaysPanel = ({
	className,
	renderDayCell,
	rootRef,
	...rest
}: {
	className?: string;
	renderDayCell?: (props: CalendarDayCellRenderProps) => ReactNode;
	rootRef?: Ref<HTMLDivElement>;
} & ComponentPropsWithoutRef<'div'>) => {
	const {
		calendar,
		selectionMode,
		value,
		onChange,
		rangeValue,
		onRangeChange,
		year,
		month,
		shiftView,
	} = useCalendarContext('Calendar.Body');
	const isRange = selectionMode === 'range';
	const focusAnchor = isRange ? (rangeValue.end ?? rangeValue.start) : value;
	const weeks = buildCalendarGrid({
		viewDate: new Date(year, month, 1),
		selected: value,
		focusDate: focusAnchor,
		range: isRange ? rangeValue : undefined,
		outside: 'hidden',
		roving: true,
	});
	const monthName = calendar.months[month] ?? '';

	const handleClick = (event: MouseEvent<HTMLDivElement>) => {
		const target = event.target;
		if (!(target instanceof Element)) return;
		const cell = target.closest('[role="gridcell"]');
		if (!cell || !event.currentTarget.contains(cell)) return;
		const dateStr = cell.getAttribute('data-date');
		if (!dateStr) return;
		const date = parseLocalDate(dateStr);
		if (!date) return;
		if (isRange) onRangeChange?.(selectNextRange(rangeValue, date));
		else onChange(date);
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.key === 'PageUp' || event.key === 'PageDown') {
			event.preventDefault();
			shiftView(event.key === 'PageUp' ? -1 : 1);
			return;
		}
		handleCalendarGridKeyDown(event, 'grid');
	};

	return (
		<div
			ref={rootRef}
			className={className}
			{...rest}
		>
			<div className={cn(chrome.weekGrid, styles.calendarWeekdays)} aria-hidden='true'>
				{weekdayLabels(calendar.weekdaysShort).map((name) => (
					<div key={name}>
						{name}
					</div>
				))}
			</div>
			<div
				className={chrome.weekGrid}
				role='grid'
				aria-label={`${monthName} ${year}`}
				onClick={handleClick}
				onKeyDown={handleKeyDown}
			>
				{weeks.flat().map((cell) => {
					if (!cell.date) {
						return (
							<div
								key={cell.key}
								className={styles.dayEmpty}
								role='presentation'
							/>
						);
					}
					const {date, day} = cell;

					return (
						<button
							key={`day-${day}`}
							type='button'
							role='gridcell'
							tabIndex={cell.tabIndex}
							className={cn(unstyled.control, focusRing.inset, chrome.cell, styles.dayCell)}
							data-date={formatLocalDate(date)}
							data-selected={cell.isSelected ? '' : undefined}
							data-today={cell.isToday ? '' : undefined}
							data-in-range={cell.inRange ? '' : undefined}
							data-range-start={cell.rangeStart ? '' : undefined}
							data-range-end={cell.rangeEnd ? '' : undefined}
							aria-selected={cell.isSelected || cell.inRange}
							aria-current={cell.isToday ? 'date' : undefined}
							aria-label={`${day} ${monthName} ${year}`}
						>
							{renderDayCell
								? renderDayCell({
									date,
									day,
									isSelected: cell.isSelected,
									isToday: cell.isToday,
									rangeStart: cell.rangeStart,
									rangeEnd: cell.rangeEnd,
									inRange: cell.inRange,
								})
								: day}
						</button>
					);
				})}
			</div>
		</div>
	);
};

export const CalendarPeriodPanel = ({
	className,
	rootRef,
	onClick,
	...rest
}: {
	rootRef?: Ref<HTMLDivElement>;
} & ComponentPropsWithoutRef<'div'>) => {
	const {
		calendar,
		t,
		value,
		year,
		month,
		yearPageStart,
		view,
		selectMonth,
		selectYear,
	} = useCalendarContext('Calendar.Body');
	const today = new Date();
	const isYears = view === 'years';
	const selectedMonth = value && value.getFullYear() === year ? value.getMonth() : null;

	const handleClick = (event: MouseEvent<HTMLDivElement>) => {
		const target = event.target;
		if (!(target instanceof Element)) return;
		const cell = target.closest('[role="gridcell"]');
		if (!cell || !event.currentTarget.contains(cell)) return;
		const yearAttr = cell.getAttribute('data-year');
		if (yearAttr != null) {
			selectYear(Number(yearAttr));
			return;
		}
		const indexAttr = cell.getAttribute('data-index');
		if (indexAttr != null) selectMonth(Number(indexAttr));
	};

	const handlePeriodClick = (event: MouseEvent<HTMLDivElement>) => {
		onClick?.(event);
		if (!event.defaultPrevented) handleClick(event);
	};

	return (
		<PeriodGrid
			rootRef={rootRef}
			className={className}
			label={isYears
				? t('calendar.yearsRange', {
					start: yearPageStart,
					end: yearPageStart + YEARS_PER_PAGE - 1,
				})
				: t('calendar.monthsOfYear', {year})}
			columnsClass={isYears ? styles.calendarYears : styles.calendarMonths}
			onClick={handlePeriodClick}
			items={isYears
				? Array.from({length: YEARS_PER_PAGE}, (_, index) => {
					const itemYear = yearPageStart + index;
					return {
						key: itemYear,
						label: itemYear,
						ariaLabel: `${itemYear}`,
						selected: (value?.getFullYear() ?? year) === itemYear,
						current: today.getFullYear() === itemYear,
						year: itemYear,
					};
				})
				: calendar.monthsShort.map((name, index) => ({
					key: name,
					label: name,
					ariaLabel: `${calendar.months[index] ?? ''} ${year}`,
					selected: selectedMonth === index || (!value && month === index),
					current: today.getFullYear() === year && today.getMonth() === index,
					monthIndex: index,
				}))}
			{...rest}
		/>
	);
};
