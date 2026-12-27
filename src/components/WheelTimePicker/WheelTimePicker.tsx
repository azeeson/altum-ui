import type {WheelTimePickerProps} from './WheelTimePicker.types';
export type {
	TimePopupProps,
	TimeValue,
	WheelTimePickerProps,
} from './WheelTimePicker.types';

import {useEffect, useLayoutEffect, useMemo, useRef, type MouseEvent} from 'react';
import styles from './WheelTimePicker.module.css';
import scroll from '../../styles/scrollable.module.css';
import unstyled from '../../styles/unstyledControl.module.css';
import {cn} from '../../core/utils/cn';
import {useLocale} from '../../locales/localeContext';
import {timeFieldRu as ru_timeField} from '../../locales/domains/dates';
import {usePrefersReducedMotion} from '../../hooks/usePrefersReducedMotion';

const localeFallback = {
	timeField: ru_timeField,
};

const ROW_HEIGHT = 36;
const LOOP_COPIES = 5;
const CENTER_COPY = 2;
const HOURS = Array.from({length: 24}, (_, index) => index);
const MINUTES = Array.from({length: 60}, (_, index) => index);

const pad2 = (value: number) => (value < 10 ? `0${value}` : `${value}`);
const normalizeMinuteStep = (step: number) => (
	Number.isFinite(step) ? Math.max(1, Math.floor(step)) : 1
);
const getRowHeight = (scroller: HTMLElement) => (
	scroller.querySelector<HTMLElement>('button[data-index]')?.offsetHeight || ROW_HEIGHT
);
const getCurrentIndex = (scroller: HTMLElement, rowHeight: number, itemCount: number) => (
	Math.min(Math.max(Math.round(scroller.scrollTop / rowHeight), 0), itemCount - 1)
);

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
	const userScrollingRef = useRef(false);
	const interactionValueRef = useRef(value);
	const ignoreTopRef = useRef<number | null>(null);
	const userIntentRef = useRef(false);
	const internalValueRef = useRef<number | null>(null);

	const renderedItems = useMemo(() => {
		if (!loop) return items;
		const copies: number[] = [];
		for (let copy = 0; copy < LOOP_COPIES; copy += 1) copies.push(...items);
		return copies;
	}, [items, loop]);
	const selectedItemIndex = items.indexOf(value);
	const centerOffset = loop ? items.length * CENTER_COPY : 0;
	const index = (selectedItemIndex < 0 ? 0 : selectedItemIndex) + centerOffset;

	const centerScroll = (currentIndex: number, rowHeight: number, preserveSubRow: boolean) => {
		const scroller = scrollRef.current;
		const copy = Math.floor(currentIndex / items.length);
		if (!scroller || !loop || items.length === 0 || copy === CENTER_COPY) return;
		const shift = (CENTER_COPY - copy) * items.length * rowHeight;
		const top = preserveSubRow
			? scroller.scrollTop + shift
			: (currentIndex + (CENTER_COPY - copy) * items.length) * rowHeight;
		ignoreTopRef.current = top;
		scroller.scrollTop = top;
	};

	const settle = () => {
		userScrollingRef.current = false;
		const scroller = scrollRef.current;
		if (!scroller || renderedItems.length === 0) return;
		const rowHeight = getRowHeight(scroller);
		const currentIndex = getCurrentIndex(scroller, rowHeight, renderedItems.length);
		const next = renderedItems[currentIndex];
		if (next != null && next !== valueRef.current) {
			valueRef.current = next;
			onChangeRef.current(next);
		}
		centerScroll(currentIndex, rowHeight, false);
		/* CSS snap доводит позицию после инерции; здесь — детерминированный финал. */
		const alignedTop = Math.round(scroller.scrollTop / rowHeight) * rowHeight;
		if (Math.abs(scroller.scrollTop - alignedTop) > 1) {
			ignoreTopRef.current = alignedTop;
			scroller.scrollTop = alignedTop;
		}
	};

	const settleRef = useRef(settle);
	settleRef.current = settle;

	useEffect(() => {
		const scroller = scrollRef.current;
		if (!scroller) return undefined;
		const onScrollEnd = () => {
			/* Программное центрирование не публикует значение. */
			if (userIntentRef.current) settleRef.current();
		};
		scroller.addEventListener('scrollend', onScrollEnd);
		return () => scroller.removeEventListener('scrollend', onScrollEnd);
	}, []);

	useLayoutEffect(() => {
		const scroller = scrollRef.current;
		if (!scroller || !active) return undefined;
		const internal = internalValueRef.current === value;
		if (internal) internalValueRef.current = null;
		if (internal && userScrollingRef.current) return undefined;
		const align = () => {
			const rowHeight = getRowHeight(scroller);
			const top = index * rowHeight;
			const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
			if (rowHeight <= 0 || scroller.clientHeight <= 0 || maxScroll + 1 < top) return false;
			ignoreTopRef.current = top;
			scroller.scrollTop = top;
			return true;
		};
		if (align()) return undefined;
		/* Контейнер ещё без размеров: центрируем, как только он их получит. */
		if (typeof ResizeObserver === 'undefined') return undefined;
		const observer = new ResizeObserver(() => {
			if (!align()) return;
			observer.disconnect();
		});
		observer.observe(scroller);
		return () => observer.disconnect();
	}, [
		active,
		compact,
		index,
		loop,
		renderedItems,
		value,
	]);

	const onScroll = () => {
		const scroller = scrollRef.current;
		if (!scroller || renderedItems.length === 0) return;
		/* Пока пользователь не взаимодействовал, скролл — программное центрирование:
		   публиковать значение нельзя, иначе mount меняет controlled value. */
		if (!userIntentRef.current) return;
		if (ignoreTopRef.current !== null && Math.abs(scroller.scrollTop - ignoreTopRef.current) <= 1) {
			return;
		}
		ignoreTopRef.current = null;
		userScrollingRef.current = true;
		const rowHeight = getRowHeight(scroller);
		const currentIndex = getCurrentIndex(scroller, rowHeight, renderedItems.length);
		const next = renderedItems[currentIndex];
		interactionValueRef.current = next;
		if (next !== valueRef.current) {
			internalValueRef.current = next;
			valueRef.current = next;
			onChangeRef.current(next);
		}
		if (loop && items.length > 0) {
			const copy = Math.floor(currentIndex / items.length);
			if (copy === 0 || copy === LOOP_COPIES - 1) centerScroll(currentIndex, rowHeight, true);
		}
	};

	const onScrollerClick = (event: MouseEvent<HTMLDivElement>) => {
		const button = (event.target as HTMLElement).closest('button[data-index]');
		if (!(button instanceof HTMLButtonElement) || !event.currentTarget.contains(button)) return;
		event.stopPropagation();
		const scroller = scrollRef.current;
		const itemIndex = Number(button.dataset.index);
		const item = renderedItems[itemIndex];
		if (!scroller || !Number.isInteger(itemIndex) || item == null) return;
		userIntentRef.current = true;
		const top = itemIndex * getRowHeight(scroller);
		ignoreTopRef.current = top;
		const settleImmediately = reduceMotion || Math.abs(scroller.scrollTop - top) <= 1;
		userScrollingRef.current = true;
		interactionValueRef.current = item;
		internalValueRef.current = item;
		if (item !== valueRef.current) {
			valueRef.current = item;
			onChange(item);
		}
		scroller.scrollTo({
			top,
			behavior: reduceMotion ? 'auto' : 'smooth',
		});
		if (settleImmediately) settle();
	};

	return (
		<div className={styles.column}>
			<div
				ref={scrollRef}
				className={cn(scroll.area, scroll.hide, styles.scroller)}
				role='listbox'
				aria-label={ariaLabel}
				onScroll={onScroll}
				onClick={onScrollerClick}
				onPointerDown={() => {
					userIntentRef.current = true;
				}}
				onWheel={() => {
					userIntentRef.current = true;
				}}
				onKeyDown={() => {
					userIntentRef.current = true;
				}}
			>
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
			</div>
		</div>
	);
}

/**
 * Попап времени из двух барабанов: часы `00–23` и минуты `00–59`.
 * Клик по значению и прокрутка меняют время; завершает прокрутку нативный `scrollend`.
 *
 * @component
 * @example
 * <WheelTimePicker value={{hours: 14, minutes: 30}} onChangeValue={setTime} />
 */
export const WheelTimePicker = ({
	value,
	onChangeValue,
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
	const minuteItems = step === 1 ? MINUTES : MINUTES.filter((minute) => minute % step === 0);
	const handleRootClick = (event: MouseEvent<HTMLDivElement>) => {
		event.stopPropagation();
	};
	const handleHoursChange = (nextHours: number) => {
		onChangeValue({
			hours: nextHours,
			minutes
		});
	};
	const handleMinutesChange = (nextMinutes: number) => {
		onChangeValue({
			hours,
			minutes: nextMinutes
		});
	};

	return (
		<div
			ref={rootRef}
			className={cn(styles.root, className)}
			data-compact={compact ? '' : undefined}
			onClick={handleRootClick}
			{...rest}
		>
			<div className={styles.columns}>
				<div className={styles.highlight} aria-hidden />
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
