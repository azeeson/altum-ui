import type {WheelTimePickerProps} from './WheelTimePicker.types';
export type {
	TimePopupProps,
	TimeValue,
	WheelTimePickerProps,
} from './WheelTimePicker.types';

import {useCallback, useEffect, useLayoutEffect, useMemo, useRef, type MouseEvent} from 'react';
import styles from './WheelTimePicker.module.css';
import scroll from '../../styles/scrollable.module.css';
import unstyled from '../../styles/unstyledControl.module.css';
import {cn} from '../../core/utils/cn';
import {useLocale} from '../../locales/localeContext';
import {ruSlice as ru_timeField} from '../../locales/slices/timeField.ru';
import {usePrefersReducedMotion} from '../../hooks/usePrefersReducedMotion';

const localeFallback = {
	timeField: ru_timeField,
};

const ROW_HEIGHT = 36;
const LOOP_COPIES = 5;
const CENTER_COPY = 2;
const SETTLE_DELAY_MS = 160;
const supportsScrollEnd = () => typeof window !== 'undefined' && 'onscrollend' in window;
const HOURS = Array.from({length: 24}, (_, index) => index);
const MINUTES = Array.from({length: 60}, (_, index) => index);

const pad2 = (value: number) => (value < 10 ? `0${value}` : `${value}`);
const normalizeMinuteStep = (step: number) => (
	Number.isFinite(step) ? Math.max(1, Math.floor(step)) : 1
);

type RowMetrics = {
	rowHeight: number;
	firstRowTop: number;
};

type IdleSession = {
	state: 'idle';
	metrics: RowMetrics | null;
	fromUserIndex: number | null;
};

type UserSession = {
	state: 'user';
	metrics: RowMetrics;
	fromUserIndex: number | null;
	scrolled: boolean;
};

type ProgrammaticSession = {
	state: 'programmatic';
	metrics: RowMetrics;
	targetIndex: number;
	scrolled: boolean;
};

type ScrollSession = IdleSession | UserSession | ProgrammaticSession;

function WheelColumn({
	items,
	value,
	onChange,
	ariaLabel,
	active,
	loop,
	compact,
}: {
	items: number[];
	value: number;
	onChange: (next: number) => void;
	ariaLabel: string;
	active: boolean;
	loop: boolean;
	compact: boolean;
}) {
	const reduceMotion = usePrefersReducedMotion();
	const scrollRef = useRef<HTMLDivElement>(null);
	const valueRef = useRef(value);
	valueRef.current = value;
	const onChangeRef = useRef(onChange);
	onChangeRef.current = onChange;
	const sessionRef = useRef<ScrollSession>({
		state: 'idle',
		metrics: null,
		fromUserIndex: null,
	});
	const ignoreScrollTopRef = useRef<number | null>(null);
	const pendingClickIndexRef = useRef<number | null>(null);
	const settleTimerRef = useRef(0);

	const renderedItems = useMemo(() => {
		if (!loop) return items;
		const copies: number[] = [];
		for (let copy = 0; copy < LOOP_COPIES; copy += 1) copies.push(...items);
		return copies;
	}, [items, loop]);
	const selectedItemIndex = items.indexOf(value);
	const centerOffset = loop ? items.length * CENTER_COPY : 0;
	const index = (selectedItemIndex < 0 ? 0 : selectedItemIndex) + centerOffset;

	const rowMetrics = useCallback((scroller: HTMLElement) => {
		const item = scroller.querySelector<HTMLElement>('button[data-index]');
		const height = item?.getBoundingClientRect().height ?? 0;
		const rowHeight = height > 0 ? height : ROW_HEIGHT;
		const firstRowTop = compact
			? 0
			: ((scroller.firstElementChild as HTMLElement | null)?.offsetHeight || rowHeight * 2);
		return {
			rowHeight,
			firstRowTop,
		};
	}, [compact]);

	/** Индекс пункта под серединой полосы выбора без чтения rect каждой кнопки. */
	const indexUnderHighlight = useCallback((scroller: HTMLElement, metrics: RowMetrics) => {
		const {rowHeight, firstRowTop} = metrics;
		const center = scroller.scrollTop + scroller.clientHeight / 2 - firstRowTop;
		const raw = Math.round(center / rowHeight - 0.5);
		return Math.min(Math.max(raw, 0), renderedItems.length - 1);
	}, [renderedItems.length]);

	const emitIfChanged = useCallback((nextIndex: number) => {
		const clamped = Math.min(Math.max(nextIndex, 0), renderedItems.length - 1);
		const next = renderedItems[clamped];
		if (next == null) return;
		const session = sessionRef.current;
		if (session.state !== 'programmatic') session.fromUserIndex = clamped;
		if (next !== valueRef.current) onChangeRef.current(next);
	}, [renderedItems]);

	const recenterScroll = useCallback((
		currentIndex: number,
		outerOnly: boolean,
		metrics: RowMetrics,
	) => {
		const scroller = scrollRef.current;
		if (!scroller || !loop || items.length === 0) return false;
		if (sessionRef.current.state === 'programmatic') return false;
		const copy = Math.floor(currentIndex / items.length);
		if (copy === CENTER_COPY) return false;
		if (outerOnly && copy > 0 && copy < LOOP_COPIES - 1) return false;
		const shift = (CENTER_COPY - copy) * items.length * metrics.rowHeight;
		if (shift === 0) return false;
		const targetTop = scroller.scrollTop + shift;
		ignoreScrollTopRef.current = targetTop;
		scroller.scrollTop = targetTop;
		return true;
	}, [items.length, loop]);

	const settleScroll = useCallback((expectedSession?: ScrollSession) => {
		const scroller = scrollRef.current;
		const session = sessionRef.current;
		if (!scroller || session.state === 'idle') return;
		if (expectedSession && session !== expectedSession) return;
		window.clearTimeout(settleTimerRef.current);
		const next = indexUnderHighlight(scroller, session.metrics);
		const clamped = Math.min(Math.max(next, 0), renderedItems.length - 1);
		if (session.state === 'programmatic') {
			sessionRef.current = {
				state: 'idle',
				metrics: session.metrics,
				fromUserIndex: null,
			};
			recenterScroll(clamped, false, session.metrics);
			return;
		}
		const same = renderedItems[clamped] === valueRef.current;
		sessionRef.current = {
			state: 'idle',
			metrics: session.metrics,
			fromUserIndex: null,
		};
		if (!same) emitIfChanged(clamped);
		recenterScroll(clamped, false, session.metrics);
	}, [
		emitIfChanged,
		indexUnderHighlight,
		recenterScroll,
		renderedItems,
	]);

	const scheduleSettle = useCallback((expectedSession?: ScrollSession) => {
		if (supportsScrollEnd()) return;
		const session = sessionRef.current;
		if (session.state === 'idle') return;
		if (expectedSession && session !== expectedSession) return;
		window.clearTimeout(settleTimerRef.current);
		settleTimerRef.current = window.setTimeout(() => {
			settleScroll(session);
		}, SETTLE_DELAY_MS);
	}, [settleScroll]);

	const startProgrammatic = useCallback((nextIndex: number) => {
		const scroller = scrollRef.current;
		if (!scroller) return null;
		window.clearTimeout(settleTimerRef.current);
		ignoreScrollTopRef.current = null;
		const session: ProgrammaticSession = {
			state: 'programmatic',
			metrics: rowMetrics(scroller),
			targetIndex: nextIndex,
			scrolled: false,
		};
		sessionRef.current = session;
		return session;
	}, [rowMetrics]);

	const scrollProgrammatic = useCallback((
		session: ProgrammaticSession,
		behavior: ScrollBehavior,
	) => {
		const scroller = scrollRef.current;
		if (!scroller || sessionRef.current !== session) return false;
		const top = session.targetIndex * session.metrics.rowHeight;
		if (behavior === 'auto') {
			ignoreScrollTopRef.current = top;
			scroller.scrollTop = top;
			const reached = Math.abs(scroller.scrollTop - top) <= 1;
			ignoreScrollTopRef.current = reached ? top : scroller.scrollTop;
			if (reached) settleScroll(session);
			return reached;
		}
		ignoreScrollTopRef.current = null;
		if (Math.abs(scroller.scrollTop - top) <= 1) {
			settleScroll(session);
			return true;
		}
		scroller.scrollTo({
			top,
			behavior,
		});
		scheduleSettle(session);
		return false;
	}, [scheduleSettle, settleScroll]);

	useLayoutEffect(() => {
		const currentSession = sessionRef.current;
		if (!active || currentSession.state === 'user') return;
		const clickIndex = pendingClickIndexRef.current;
		if (clickIndex !== null) {
			pendingClickIndexRef.current = null;
			const clickSession = startProgrammatic(clickIndex);
			if (clickSession) scrollProgrammatic(clickSession, reduceMotion ? 'auto' : 'smooth');
			return;
		}
		if (currentSession.state === 'idle' && currentSession.fromUserIndex !== null) {
			const userIndex = currentSession.fromUserIndex;
			currentSession.fromUserIndex = null;
			if (renderedItems[userIndex] === value) return;
		}
		const session = startProgrammatic(index);
		if (!session) return;
		let frames = 0;
		let frameId = 0;
		let cancelled = false;
		const tryAlign = () => {
			if (cancelled || sessionRef.current !== session) return;
			const reached = scrollProgrammatic(session, 'auto');
			if (reached) return;
			frames += 1;
			if (frames > 30) {
				settleScroll(session);
				return;
			}
			frameId = requestAnimationFrame(tryAlign);
		};
		tryAlign();
		return () => {
			cancelled = true;
			cancelAnimationFrame(frameId);
			if (sessionRef.current === session) {
				sessionRef.current = {
					state: 'idle',
					metrics: session.metrics,
					fromUserIndex: null,
				};
			}
		};
	}, [
		active,
		index,
		reduceMotion,
		renderedItems,
		scrollProgrammatic,
		settleScroll,
		startProgrammatic,
		value,
	]);

	useEffect(() => () => {
		window.clearTimeout(settleTimerRef.current);
	}, []);

	useEffect(() => {
		const scroller = scrollRef.current;
		if (!scroller || !supportsScrollEnd()) return;
		const onScrollEnd = () => {
			const session = sessionRef.current;
			if (session.state === 'programmatic') {
				const top = session.targetIndex * session.metrics.rowHeight;
				if (Math.abs(scroller.scrollTop - top) > 1) {
					if (!session.scrolled) return;
					sessionRef.current = {
						state: 'user',
						metrics: session.metrics,
						fromUserIndex: null,
						scrolled: true,
					};
				}
			}
			settleScroll();
		};
		scroller.addEventListener('scrollend', onScrollEnd);
		return () => scroller.removeEventListener('scrollend', onScrollEnd);
	}, [settleScroll]);

	const startUserScroll = useCallback(() => {
		if (sessionRef.current.state === 'user') return;
		const scroller = scrollRef.current;
		if (!scroller) return;
		const previous = sessionRef.current;
		window.clearTimeout(settleTimerRef.current);
		ignoreScrollTopRef.current = null;
		sessionRef.current = {
			state: 'user',
			metrics: rowMetrics(scroller),
			fromUserIndex: previous.state === 'idle' ? previous.fromUserIndex : null,
			scrolled: false,
		};
	}, [rowMetrics]);

	const onScroll = () => {
		const scroller = scrollRef.current;
		if (!scroller) return;
		const ignoredTop = ignoreScrollTopRef.current;
		if (ignoredTop !== null) {
			if (Math.abs(scroller.scrollTop - ignoredTop) <= 1) return;
			ignoreScrollTopRef.current = null;
		}
		if (sessionRef.current.state === 'idle') startUserScroll();
		const session = sessionRef.current;
		if (session.state === 'idle') return;
		session.scrolled = true;
		if (session.state === 'programmatic') {
			scheduleSettle(session);
			return;
		}
		const currentIndex = indexUnderHighlight(scroller, session.metrics);
		emitIfChanged(currentIndex);
		recenterScroll(currentIndex, true, session.metrics);
		scheduleSettle(session);
	};

	const onPointerRelease = () => {
		const session = sessionRef.current;
		if (session.state !== 'user') return;
		if (!session.scrolled) {
			settleScroll(session);
			return;
		}
		scheduleSettle(session);
	};

	const onWheel = () => {
		if (sessionRef.current.state === 'idle') return;
		startUserScroll();
		scheduleSettle();
	};

	const onScrollerClick = (event: MouseEvent<HTMLDivElement>) => {
		const button = (event.target as HTMLElement).closest('button[data-index]');
		if (!(button instanceof HTMLButtonElement) || !event.currentTarget.contains(button)) return;
		event.stopPropagation();
		const itemIndex = Number(button.dataset.index);
		if (!Number.isInteger(itemIndex)) return;
		const item = renderedItems[itemIndex];
		if (item == null) return;
		window.clearTimeout(settleTimerRef.current);
		if (item === valueRef.current) {
			const session = startProgrammatic(itemIndex);
			if (session) scrollProgrammatic(session, reduceMotion ? 'auto' : 'smooth');
			return;
		}
		const previous = sessionRef.current;
		sessionRef.current = {
			state: 'idle',
			metrics: previous.metrics,
			fromUserIndex: null,
		};
		pendingClickIndexRef.current = itemIndex;
		onChange(item);
	};

	return (
		<div className={styles.column}>
			<div
				ref={scrollRef}
				className={cn(scroll.area, scroll.hide, styles.scroller)}
				role='listbox'
				aria-label={ariaLabel}
				onPointerDown={startUserScroll}
				onPointerUp={onPointerRelease}
				onPointerCancel={onPointerRelease}
				onWheel={onWheel}
				onScroll={onScroll}
				onClick={onScrollerClick}
			>
				{compact ? null : <div className={styles.spacer} aria-hidden />}
				{renderedItems.map((item, itemIndex) => {
					const isValue = selectedItemIndex >= 0 && item === value;
					const selected = isValue && itemIndex === index;
					return (
						<button
							key={loop ? itemIndex : item}
							type='button'
							role='option'
							aria-selected={selected}
							aria-current={selected || undefined}
							data-selected={isValue ? '' : undefined}
							className={cn(unstyled.control, styles.item)}
							data-index={itemIndex}
						>
							{pad2(item)}
						</button>
					);
				})}
				{compact ? null : <div className={styles.spacer} aria-hidden />}
			</div>
		</div>
	);
}

/**
 * Попап времени из двух барабанов: часы `00–23` и минуты `00–59`.
 *
 * @component
 * @example
 * <WheelTimePicker value={{hours: 14, minutes: 30}} onChange={setTime} />
 */
export const WheelTimePicker = ({
	value,
	onChange,
	active = true,
	loop = false,
	minuteStep = 1,
	compact = false,
	className,
	rootRef,
	...rest
}: WheelTimePickerProps) => {
	const {messages} = useLocale(localeFallback);
	const hours = value?.hours ?? 0;
	const minutes = value?.minutes ?? 0;
	const step = normalizeMinuteStep(minuteStep);
	const minuteItems = useMemo(
		() => step === 1 ? MINUTES : MINUTES.filter((minute) => minute % step === 0),
		[step],
	);
	const handleRootClick = useCallback((event: MouseEvent<HTMLDivElement>) => {
		event.stopPropagation();
	}, []);
	const handleHoursChange = useCallback((nextHours: number) => {
		onChange({
			hours: nextHours,
			minutes
		});
	}, [minutes, onChange]);
	const handleMinutesChange = useCallback((nextMinutes: number) => {
		onChange({
			hours,
			minutes: nextMinutes
		});
	}, [hours, onChange]);

	return (
		<div
			ref={rootRef}
			className={cn(styles.root, className)}
			onClick={handleRootClick}
			{...rest}
		>
			<div className={styles.highlight} aria-hidden />
			<div className={styles.columns}>
				<WheelColumn
					items={HOURS}
					value={hours}
					ariaLabel={messages.timeField.hours}
					active={active}
					loop={loop}
					compact={compact}
					onChange={handleHoursChange}
				/>
				<div className={styles.separator} aria-hidden>
					:
				</div>
				<WheelColumn
					items={minuteItems}
					value={minutes}
					ariaLabel={messages.timeField.minutes}
					active={active}
					loop={loop}
					compact={compact}
					onChange={handleMinutesChange}
				/>
			</div>
		</div>
	);
};
