import {
	createContext,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
	useSyncExternalStore,
} from 'react';
import {getCtx} from '../../core/utils/bundle';
import {useControlledStateWithCallback} from '../../hooks/useControlledState';
import {startOfDay} from '../Calendar/Calendar.utils';
import {
	createCalendarBoardHoverStore,
	type CalendarBoardHoverStore,
} from './calendarBoardHoverStore';
import type {
	CalendarBoardContextValue,
	CalendarBoardProviderProps,
} from './CalendarBoard.types';

export type {
	CalendarBoardView,
	CalendarBoardTask,
	CalendarBoardTaskLayout,
	CalendarBoardTaskRenderProps,
	CalendarBoardDayCellRenderProps,
	CalendarBoardYearMonthRenderProps,
	CalendarBoardContextValue,
	CalendarBoardProviderProps,
} from './CalendarBoard.types';

type CalendarBoardOwnedHoverStore = CalendarBoardHoverStore & {
	setOwnedHovered: (owner: object, taskId: string) => void;
	clearOwnedHovered: (owner: object) => void;
};

type CalendarBoardStore = CalendarBoardContextValue & {
	hoverStore: CalendarBoardOwnedHoverStore;
};

function createOwnedHoverStore(): CalendarBoardOwnedHoverStore {
	const store = createCalendarBoardHoverStore();
	let activeOwner: object | null = null;

	return {
		...store,
		setHovered(taskId) {
			activeOwner = null;
			store.setHovered(taskId);
		},
		setOwnedHovered(owner, taskId) {
			activeOwner = owner;
			store.setHovered(taskId);
		},
		clearOwnedHovered(owner) {
			if (activeOwner !== owner) return;
			activeOwner = null;
			store.setHovered(null);
		},
	};
}

const CalendarBoardContext = createContext<CalendarBoardStore | undefined>(undefined);

export function useCalendarBoard(component: string): CalendarBoardStore {
	return getCtx(
		CalendarBoardContext,
		`${component} должен использоваться внутри CalendarBoard.Provider`,
	);
}

export function useCalendarBoardHoverStore(component: string): CalendarBoardOwnedHoverStore {
	return useCalendarBoard(component).hoverStore;
}

/**
 * Подсветка задачи по `taskId` через внешний hover-store (`useSyncExternalStore`).
 * Меняется только boolean для затронутых id — ячейки доски не перерисовываются.
 *
 * @param taskId - id задачи / сегмента
 * @returns `highlighted` и обработчики pointer enter/leave
 *
 * @example
 * const {highlighted, onMouseEnter, onMouseLeave} = useCalendarBoardTaskHover(task.id);
 */
export function useCalendarBoardTaskHover(taskId: string): {
	highlighted: boolean;
	onMouseEnter: () => void;
	onMouseLeave: () => void;
} {
	const store = useCalendarBoardHoverStore('useCalendarBoardTaskHover');
	const ownerRef = useRef<object | null>(null);
	if (ownerRef.current === null) ownerRef.current = {};
	const owner = ownerRef.current;
	const highlighted = useSyncExternalStore(
		store.subscribe,
		() => store.getSnapshot() === taskId,
		() => false,
	);

	const onMouseEnter = useCallback(() => store.setOwnedHovered(owner, taskId), [owner, store, taskId]);
	const onMouseLeave = useCallback(() => store.clearOwnedHovered(owner), [owner, store]);

	useEffect(() => () => store.clearOwnedHovered(owner), [owner, store, taskId]);

	return {
		highlighted,
		onMouseEnter,
		onMouseLeave,
	};
}

/**
 * Контекст `CalendarBoard.Provider` для кастомных ячеек / задач вне составных частей.
 * Бросает ошибку вне Provider.
 *
 * @returns Состояние доски (view, tasks, callbacks). Hover — через {@link useCalendarBoardTaskHover}.
 *
 * @example
 * const {tasks, setView} = useCalendarBoardContext();
 */
export function useCalendarBoardContext(): CalendarBoardContextValue {
	return useCalendarBoard('useCalendarBoardContext');
}

export const CalendarBoardProvider = ({
	children,
	view: controlledView,
	defaultView = 'month',
	onViewChange,
	viewDate: controlledViewDate,
	defaultViewDate,
	onViewDateChange,
	selectedDate: controlledSelectedDate,
	onSelectedDateChange,
	tasks = [],
	weekStartsOn = 1,
	dayStartHour = 0,
	dayEndHour = 24,
	hourHeight = 48,
	onTaskClick,
	renderTask,
	renderDayCell,
	renderYearMonth,
}: CalendarBoardProviderProps) => {
	const [hoverStore] = useState(createOwnedHoverStore);
	const [view, setView] = useControlledStateWithCallback(
		controlledView,
		defaultView,
		onViewChange,
	);
	const [viewDate, setViewDateRaw] = useControlledStateWithCallback(
		controlledViewDate !== undefined ? startOfDay(controlledViewDate) : undefined,
		startOfDay(defaultViewDate ?? controlledSelectedDate ?? new Date()),
		onViewDateChange,
	);
	const [selectedDate, setSelectedDateRaw] = useControlledStateWithCallback<Date | undefined>(
		controlledSelectedDate !== undefined
			? (controlledSelectedDate ? startOfDay(controlledSelectedDate) : undefined)
			: undefined,
		controlledSelectedDate ? startOfDay(controlledSelectedDate) : undefined,
		onSelectedDateChange
			? (next) => {
				if (next) onSelectedDateChange(next);
			}
			: undefined,
	);

	const setViewDate = useCallback((next: Date) => setViewDateRaw(startOfDay(next)), [setViewDateRaw]);
	const setSelectedDate = useCallback((next: Date) => setSelectedDateRaw(startOfDay(next)), [setSelectedDateRaw]);

	const value = useMemo<CalendarBoardStore>(() => ({
		hoverStore,
		view,
		setView,
		viewDate,
		setViewDate,
		selectedDate,
		setSelectedDate,
		tasks,
		weekStartsOn,
		dayStartHour,
		dayEndHour,
		hourHeight,
		onTaskClick,
		renderTask,
		renderDayCell,
		renderYearMonth,
	}), [
		dayEndHour,
		dayStartHour,
		hourHeight,
		hoverStore,
		onTaskClick,
		renderDayCell,
		renderTask,
		renderYearMonth,
		selectedDate,
		setSelectedDate,
		setView,
		setViewDate,
		tasks,
		view,
		viewDate,
		weekStartsOn,
	]);

	return (
		<CalendarBoardContext.Provider value={value}>
			{children}
		</CalendarBoardContext.Provider>
	);
};

export function hoverTaskFromPointer(
	store: CalendarBoardHoverStore,
	event: {target: EventTarget | null},
) {
	const node = event.target instanceof Element
		? event.target.closest('[data-task-id]')
		: null;
	if (node instanceof HTMLElement) store.setHovered(node.dataset.taskId ?? null);
}
