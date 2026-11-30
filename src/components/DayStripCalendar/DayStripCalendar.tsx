import type {DayStripCalendarProps} from './DayStripCalendar.types';
export type {
	DayStripDayRenderProps,
	DayStripCalendarProps,
} from './DayStripCalendar.types';

import {
	useCallback,
	useId,
	type KeyboardEvent,
	type MouseEvent,
} from 'react';
import {
	addDays,
	formatMonthYear,
	startOfDay,
	getWeekStart,
} from '../Calendar/Calendar.utils';
import {
	buildCalendarGrid,
	handleCalendarGridKeyDown,
	weekdayLabelFor,
} from '../internal/CalendarGrid/CalendarGrid';
import {PeriodHeader} from '../../base/PeriodHeader';
import unstyled from '../../styles/unstyledControl.module.css';
import styles from './DayStripCalendar.module.css';
import {cn} from '../../core/utils/cn';
import {useControlledStateWithCallback} from '../../hooks/useControlledState';
import {useLocale} from '../../locales/localeContext';
import {ruSlice as ru_calendar} from '../../locales/slices/calendar.ru';
import {ruSlice as ru_dayStrip} from '../../locales/slices/dayStrip.ru';

const localeFallback = {
	calendar: ru_calendar,
	dayStrip: ru_dayStrip,
};

/**
 * Горизонтальная полоса дней для быстрого выбора даты в недельном или произвольном окне.
 * Стрелки на ленте переводят фокус, шапка листает видимое окно.
 *
 * @component
 * @example
 * <DayStripCalendar value={date} onChange={setDate} daysCount={7} />
 */
export function DayStripCalendar({
	value,
	onChange,
	viewDate: controlledViewDate,
	onViewDateChange,
	daysCount = 7,
	weekStartsOn = 1,
	showHeader = true,
	showNav = true,
	className,
	'aria-label': ariaLabel,
	renderDay,
	rootRef,
	...rest
}: DayStripCalendarProps) {
	const {messages} = useLocale(localeFallback);
	const {months, weekdaysShort} = messages.calendar;
	const labelId = useId();
	const selected = value ? startOfDay(value) : undefined;
	const anchor = selected ?? startOfDay(new Date());
	const [viewDate, setViewDate] = useControlledStateWithCallback(
		controlledViewDate !== undefined ? startOfDay(controlledViewDate) : undefined,
		getWeekStart(anchor, weekStartsOn),
		onViewDateChange,
	);
	const days = buildCalendarGrid({
		viewDate,
		daysCount,
		selected,
		roving: true,
	})[0] ?? [];
	const shiftView = useCallback((direction: -1 | 1) => {
		setViewDate(startOfDay(addDays(viewDate, direction * daysCount)));
	}, [daysCount, setViewDate, viewDate]);
	const handlePrev = useCallback(() => shiftView(-1), [shiftView]);
	const handleNext = useCallback(() => shiftView(1), [shiftView]);
	const handleDayClick = useCallback((event: MouseEvent<HTMLDivElement>) => {
		const option = (event.target as Element).closest('[role="option"]');
		if (!(option instanceof HTMLElement) || !event.currentTarget.contains(option)) return;
		const time = Number(option.dataset.time);
		if (!Number.isFinite(time)) return;
		onChange(startOfDay(new Date(time)));
	}, [onChange]);
	const handleDayKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
		handleCalendarGridKeyDown(event, 'strip');
	}, []);

	return (
		<div
			ref={rootRef}
			className={cn(styles.root, className)}
			role='group'
			aria-label={showHeader ? undefined : (ariaLabel ?? messages.dayStrip.ariaLabel)}
			aria-labelledby={showHeader ? labelId : undefined}
			{...rest}
		>
			<PeriodHeader
				title={formatMonthYear(selected ?? viewDate, months)}
				titleId={labelId}
				showTitle={showHeader}
				showNav={showNav}
				onPrev={handlePrev}
				onNext={handleNext}
				prevLabel={messages.dayStrip.prev}
				nextLabel={messages.dayStrip.next}
			/>

			<div
				className={styles.strip}
				role='listbox'
				aria-label={messages.dayStrip.days}
				aria-orientation='horizontal'
				onClick={handleDayClick}
				onKeyDown={handleDayKeyDown}
			>
				{days.map((cell) => {
					const {date} = cell;
					if (!date) return null;
					const weekday = weekdayLabelFor(date, weekStartsOn, weekdaysShort);
					const dayOfMonth = cell.day;
					const optionId = `${labelId}-day-${cell.key}`;

					return (
						<button
							key={optionId}
							id={optionId}
							type='button'
							role='option'
							aria-selected={cell.isSelected}
							aria-current={cell.isToday ? 'date' : undefined}
							aria-label={`${weekday}, ${dayOfMonth} ${formatMonthYear(date, months)}`}
							data-selected={cell.isSelected ? '' : undefined}
							data-today={cell.isToday ? '' : undefined}
							data-time={date.getTime()}
							tabIndex={cell.tabIndex}
							className={cn(unstyled.control, styles.day)}
						>
							{renderDay
								? renderDay({
									date,
									dayOfMonth,
									weekdayLabel: weekday,
									isSelected: cell.isSelected,
									isToday: cell.isToday,
								})
								: (
									<>
										<span className={styles.weekday}>
											{weekday}
										</span>
										<span className={styles.dayNumber}>
											{dayOfMonth}
										</span>
									</>
								)}
						</button>
					);
				})}
			</div>
		</div>
	);
}
