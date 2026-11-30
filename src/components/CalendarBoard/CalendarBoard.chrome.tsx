import {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	type PointerEvent,
	type Ref,
} from 'react';
import {Text} from '../Text/Text';
import {
	addDays,
	formatMonthYear,
	getWeekStart,
	weekdayLabelFor,
} from '../Calendar/Calendar.utils';
import {PeriodHeader} from '../../base/PeriodHeader';
import {SegmentedControl} from '../SegmentedControl/SegmentedControl';
import {
	useCalendarBoard,
	useCalendarBoardHoverStore,
	type CalendarBoardView,
} from './CalendarBoard.context';
import styles from './CalendarBoard.module.css';
import {cn} from '../../core/utils/cn';
import {uEvMerge, uRef} from '../../core/utils/bundle';
import {useLocale} from '../../locales/localeContext';
import type {
	CalendarBoardViewSwitchProps,
	CalendarBoardRootProps,
	CalendarBoardHeaderProps,
	CalendarBoardTitleProps,
	CalendarBoardNavProps,
} from './CalendarBoard.types';
import {ruSlice as ru_calendar} from '../../locales/slices/calendar.ru';
import {ruSlice as ru_calendarBoard} from '../../locales/slices/calendarBoard.ru';

const localeFallback = {
	calendar: ru_calendar,
	calendarBoard: ru_calendarBoard,
};

export type {
	CalendarBoardRootProps,
	CalendarBoardHeaderProps,
	CalendarBoardTitleProps,
	CalendarBoardNavProps,
} from './CalendarBoard.types';

function taskFromTarget(target: EventTarget | null, root: HTMLElement): HTMLElement | null {
	const node = target instanceof Element ? target.closest('[data-task-id]') : null;
	return node instanceof HTMLElement && root.contains(node) ? node : null;
}

export const CalendarBoardRoot = ({
	children,
	className,
	style,
	rootRef,
	onPointerOver,
	onPointerOut,
	'aria-label': ariaLabel,
	...rest
}: CalendarBoardRootProps) => {
	const {messages} = useLocale(localeFallback);
	const hoverStore = useCalendarBoardHoverStore('CalendarBoard.Root');
	const root = useRef<HTMLDivElement>(null);
	const highlightedNodes = useRef<Set<HTMLElement>>(new Set());
	const hoveredTask = useRef<HTMLElement | null>(null);
	const hoveredTaskId = useRef<string | null>(null);
	const setRootRef = useMemo(() => uRef(rootRef, root), [rootRef]);

	const updateHighlight = useCallback((taskId: string | null) => {
		const previous = highlightedNodes.current;
		const next = new Set<HTMLElement>();
		if (taskId !== null && root.current) {
			root.current.querySelectorAll<HTMLElement>('[data-task-id][data-task-hover=""]').forEach((node) => {
				if (node.dataset.taskId === taskId) next.add(node);
			});
		}
		previous.forEach((node) => {
			if (!next.has(node) && node.getAttribute('data-task-hover') !== 'controlled') {
				node.removeAttribute('data-highlighted');
			}
		});
		next.forEach((node) => {
			if (!previous.has(node)) node.setAttribute('data-highlighted', '');
		});
		highlightedNodes.current = next;
	}, []);

	const clearHover = () => {
		hoveredTask.current = null;
		hoveredTaskId.current = null;
		updateHighlight(null);
		hoverStore.setHovered(null);
	};
	const hoverTask = (target: EventTarget | null, pointerOut = false) => {
		const rootNode = root.current;
		if (!rootNode) return;
		const node = taskFromTarget(target, rootNode);
		if (node) {
			const taskId = node.dataset.taskId ?? null;
			hoveredTask.current = node;
			hoveredTaskId.current = taskId;
			updateHighlight(taskId);
			hoverStore.setHovered(taskId);
			return;
		}
		if (hoveredTask.current) {
			clearHover();
			return;
		}
		if (pointerOut && (!(target instanceof Node) || !rootNode.contains(target))) {
			updateHighlight(null);
			hoverStore.setHovered(null);
		}
	};
	const handlePointerOver = (event: PointerEvent<HTMLDivElement>) => hoverTask(event.target);
	const handlePointerOut = (event: PointerEvent<HTMLDivElement>) => {
		hoverTask(event.relatedTarget, true);
	};

	useEffect(() => {
		const node = hoveredTask.current;
		const taskId = hoveredTaskId.current;
		if (node && (!root.current?.contains(node) || (node.dataset.taskId ?? null) !== taskId)) {
			hoveredTask.current = null;
			hoveredTaskId.current = null;
			updateHighlight(null);
			if (hoverStore.getSnapshot() === taskId) hoverStore.setHovered(null);
			return;
		}
		updateHighlight(hoverStore.getSnapshot());
	});
	useEffect(() => hoverStore.subscribe(() => {
		updateHighlight(hoverStore.getSnapshot());
	}), [hoverStore, updateHighlight]);
	useEffect(() => () => {
		hoveredTask.current = null;
		hoveredTaskId.current = null;
		updateHighlight(null);
		hoverStore.setHovered(null);
	}, [hoverStore, updateHighlight]);

	return (
		<div
			{...rest}
			ref={setRootRef}
			className={cn(styles.root, className)}
			style={style}
			role='region'
			aria-label={ariaLabel ?? messages.calendarBoard.ariaLabel}
			onPointerOver={uEvMerge(onPointerOver, handlePointerOver)}
			onPointerOut={uEvMerge(onPointerOut, handlePointerOut)}
		>
			{children}
		</div>
	);
};

export const CalendarBoardHeader = ({
	children,
	className,
	rootRef,
	title,
	...rest
}: CalendarBoardHeaderProps) => (
	<PeriodHeader
		{...rest}
		rootRef={rootRef}
		rootTitle={title}
		className={cn(styles.header, className)}
	>
		{children ?? null}
	</PeriodHeader>
);

export const CalendarBoardTitle = ({
	className,
	rootRef,
	...rest
}: CalendarBoardTitleProps) => {
	const {view, viewDate, weekStartsOn} = useCalendarBoard('CalendarBoard.Title');
	const {messages} = useLocale(localeFallback);
	const {months, monthsShort, weekdaysShort} = messages.calendar;

	const label = useMemo(() => {
		if (view === 'year') return String(viewDate.getFullYear());
		if (view === 'month') return formatMonthYear(viewDate, months);
		if (view === 'day') {
			const weekday = weekdayLabelFor(viewDate, weekStartsOn, weekdaysShort);
			return `${weekday}, ${viewDate.getDate()} ${formatMonthYear(viewDate, months)}`;
		}
		const start = getWeekStart(viewDate, weekStartsOn);
		const end = addDays(start, 6);
		if (start.getMonth() === end.getMonth()) {
			return `${start.getDate()}–${end.getDate()} ${formatMonthYear(start, months)}`;
		}
		const startMonth = monthsShort[start.getMonth()];
		const endMonth = monthsShort[end.getMonth()];
		return `${start.getDate()} ${startMonth} – ${end.getDate()} ${endMonth} ${end.getFullYear()}`;
	}, [
		months,
		monthsShort,
		view,
		viewDate,
		weekdaysShort,
		weekStartsOn
	]);

	return (
		<Text
			{...rest}
			as='div'
			size='lg'
			weight='semibold'
			rootRef={rootRef as Ref<HTMLElement>}
			className={cn(styles.title, className)}
		>
			{label}
		</Text>
	);
};

export const CalendarBoardNav = ({
	children: _children,
	className,
	rootRef,
	title,
	...rest
}: CalendarBoardNavProps) => {
	const {view, viewDate, setViewDate} = useCalendarBoard('CalendarBoard.Nav');
	const {messages} = useLocale(localeFallback);

	const shift = (direction: -1 | 1) => {
		if (view === 'year') {
			setViewDate(new Date(viewDate.getFullYear() + direction, viewDate.getMonth(), 1));
			return;
		}
		if (view === 'month') {
			setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + direction, 1));
			return;
		}
		if (view === 'week') {
			setViewDate(addDays(viewDate, direction * 7));
			return;
		}
		setViewDate(addDays(viewDate, direction));
	};

	const goPrev = () => shift(-1);
	const goNext = () => shift(1);

	return (
		<PeriodHeader
			{...rest}
			rootRef={rootRef}
			rootTitle={title}
			className={cn(styles.nav, className)}
			showTitle={false}
			showTitleSpacer={false}
			navVariant='secondary'
			onPrev={goPrev}
			onNext={goNext}
			prevLabel={messages.calendarBoard.prevPeriod}
			nextLabel={messages.calendarBoard.nextPeriod}
		/>
	);
};

export const CalendarBoardViewSwitch = ({
	className,
	variant = 'tinted',
	size = 'sm',
	rootRef,
	...rest
}: CalendarBoardViewSwitchProps) => {
	const {view, setView} = useCalendarBoard('CalendarBoard.ViewSwitch');
	const {messages} = useLocale(localeFallback);
	const viewOptions = useMemo<Array<{
		label: string;
		value: CalendarBoardView
	}>>(() => [
		{
			label: messages.calendarBoard.views.month,
			value: 'month'
		},
		{
			label: messages.calendarBoard.views.week,
			value: 'week'
		},
		{
			label: messages.calendarBoard.views.day,
			value: 'day'
		},
		{
			label: messages.calendarBoard.views.year,
			value: 'year'
		},
	], [messages.calendarBoard.views]);

	return (
		<div
			{...rest}
			ref={rootRef}
			className={cn(styles.viewSwitch, className)}
		>
			<SegmentedControl
				aria-label={messages.calendarBoard.viewSwitchAria}
				options={viewOptions}
				value={view}
				onChange={setView}
				variant={variant}
				size={size}
			/>
		</div>
	);
};
