import type {PopupSwitchOption, PopupSwitchProps} from './PopupSwitch.types';
export type {
	PopupSwitchAlign,
	PopupSwitchOption,
	PopupSwitchProps,
	PopupSwitchVariant,
	PopupSwitchWidth,
} from './PopupSwitch.types';

import {
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
	type CSSProperties,
	type KeyboardEvent,
	type MouseEvent,
	type PointerEvent,
} from 'react';
import {flushSync} from 'react-dom';
import {Button} from '../Button/Button';
import {IconChevronUpDown} from '../../icons/icons/IconChevronUpDown';
import {useAnchor} from '../../hooks/useAnchor';
import {useFallbackId} from '../../hooks/useFallbackId';
import {handleRovingListKeyDown, ROVING_ITEM_ATTR} from '../../hooks/useRovingList';
import {cn} from '../../core/utils/cn';
import scroll from '../../styles/scrollable.module.css';
import {uRef} from '../../core/utils/bundle';
import {
	anchorNameFor,
	hidePopover,
	popoverDomId,
	showPopover,
} from '../../core/utils/popover';
import styles from './PopupSwitch.module.css';

function optionIndex(node: Element | null): number | null {
	if (!(node instanceof HTMLElement)) return null;
	const index = Number(node.dataset.index);
	return Number.isInteger(index) ? index : null;
}

function alignSelected(panel: HTMLDivElement, trigger: HTMLButtonElement, index: number) {
	const selected = panel.querySelector<HTMLElement>(`[data-index="${index}"]`)
		?? panel.querySelector<HTMLElement>('[role="option"]');
	const itemTop = selected?.offsetTop ?? 0;
	if (panel.scrollHeight - panel.offsetHeight > 0) panel.setAttribute('data-scroll', '');
	else panel.removeAttribute('data-scroll');
	const maxScroll = Math.max(0, panel.scrollHeight - panel.offsetHeight);
	const triggerTop = trigger.getBoundingClientRect().top;
	const panelTop = panel.getBoundingClientRect().top;
	panel.scrollTop = Math.min(Math.max(itemTop - (triggerTop - panelTop), 0), maxScroll);
}

/**
 * Кнопка текущего значения. Список — нативный `popover`: клик снаружи и Escape
 * закрывает браузер. CSS Anchor и `clamp()` держат панель у кнопки внутри окна,
 * `scrollTop` совмещает выбранный пункт с триггером.
 *
 * @component
 * @template T
 * @example
 * <PopupSwitch
 *   options={[{value: 'day', label: 'День'}, {value: 'week', label: 'Неделя'}]}
 *   value={period}
 *   onChange={setPeriod}
 * />
 */
export function PopupSwitch<T extends string | number = string>({
	value,
	options,
	onChange,
	disabled = false,
	className,
	placeholder,
	size = 'md',
	variant = 'secondary',
	width = 'auto',
	align = 'start',
	rootRef,
	'aria-label': ariaLabel,
}: PopupSwitchProps<T>) {
	const listId = popoverDomId(useFallbackId());
	const triggerId = `${listId}-trigger`;
	const anchorName = anchorNameFor(listId);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const panelRef = useRef<HTMLDivElement>(null);
	const setTriggerRefs = useMemo(() => uRef(rootRef, triggerRef), [rootRef]);
	// Пока панель гаснет, в списке остаётся прежний пункт — иначе ряд сдвигается.
	// Кнопка показывает новое значение сразу. Актуальное значение попадает в список
	// на следующем открытии (`beforetoggle`).
	const [visibleValue, setVisibleValue] = useState(value);
	const valueRef = useRef(value);
	const optionsRef = useRef(options);
	const closeTokenRef = useRef(0);
	const commitCloseRef = useRef(false);
	const reopenGuardRef = useRef(false);
	const disabledRef = useRef(disabled);
	const placeRef = useRef<() => void>(() => {});
	valueRef.current = value;
	optionsRef.current = options;
	disabledRef.current = disabled;
	const visibleIndex = options.findIndex((option) => option.value === visibleValue);
	const panelSelectedIndex = visibleIndex >= 0 ? visibleIndex : 0;
	const selectedIndex = options.findIndex((option) => option.value === value);
	const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;
	const stableWidth = width === 'options';
	const reserveIcon = stableWidth && options.some((option) => option.icon != null);

	useAnchor(anchorName, triggerRef);

	useLayoutEffect(() => {
		const node = triggerRef.current;
		if (node && !node.hasAttribute('aria-expanded')) node.setAttribute('aria-expanded', 'false');
	}, [anchorName]);

	useLayoutEffect(() => {
		if (!disabled) return;
		closeTokenRef.current += 1;
		const panel = panelRef.current;
		panel?.removeAttribute('data-closing');
		hidePopover(panel);
	}, [disabled]);

	const selectAt = (index: number) => {
		const option = options[index];
		if (!option) return;
		onChange(option.value);
		hidePopover(panelRef.current);
	};

	const syncVisibleValue = () => {
		flushSync(() => setVisibleValue(valueRef.current));
	};

	const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
		if (disabled) return;
		if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
		event.preventDefault();
		const panel = panelRef.current;
		if (panel?.hasAttribute('data-closing')) {
			closeTokenRef.current += 1;
			panel.removeAttribute('data-closing');
			syncVisibleValue();
			placeRef.current();
		}
		showPopover(panel);
	};

	const onTriggerPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
		if (disabled || event.button !== 0) return;
		const panel = panelRef.current;
		if (!panel?.hasAttribute('data-closing')) return;
		reopenGuardRef.current = true;
		closeTokenRef.current += 1;
		panel.removeAttribute('data-closing');
		syncVisibleValue();
		placeRef.current();
		requestAnimationFrame(() => {
			reopenGuardRef.current = false;
			// Клик по кнопке забирает фокус после pointerdown — вернуть его пункту до кадра.
			placeRef.current();
		});
	};

	const onListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (options.length === 0) return;
		if (event.key === 'Enter' || event.key === ' ') {
			const option = (event.target as HTMLElement).closest('[role="option"]');
			const index = optionIndex(option);
			if (index == null || !event.currentTarget.contains(option)) return;
			event.preventDefault();
			selectAt(index);
			return;
		}
		handleRovingListKeyDown(event, 'vertical');
	};

	const onOptionClick = (event: MouseEvent<HTMLDivElement>) => {
		const option = (event.target as HTMLElement).closest('[role="option"]');
		if (!(option instanceof HTMLElement) || !event.currentTarget.contains(option)) return;
		if (option.hasAttribute('disabled')) return;
		const index = optionIndex(option);
		if (index == null) return;
		selectAt(index);
	};

	placeRef.current = () => {
		const panel = panelRef.current;
		const trigger = triggerRef.current;
		if (!panel || !trigger || !panel.matches(':popover-open')) return;
		const nextIndex = optionsRef.current.findIndex((option) => option.value === valueRef.current);
		const resolvedIndex = nextIndex >= 0 ? nextIndex : 0;
		alignSelected(panel, trigger, resolvedIndex);
		panel.setAttribute('data-ready', '');
		const current = panel.querySelector<HTMLElement>(
			nextIndex >= 0 ? `[data-index="${resolvedIndex}"]` : '[role="option"]',
		);
		current?.focus({preventScroll: true});
	};

	useLayoutEffect(() => {
		const panel = panelRef.current;
		if (!panel) return;

		const finishClose = (token: number) => {
			if (closeTokenRef.current !== token || !panel.isConnected) return;
			commitCloseRef.current = true;
			// 0s на время hide: иначе display/overlay держат top layer ещё 0.2s.
			// Снимать inline-длительность только после flush, иначе к кадру она уже пустая.
			panel.style.transitionDuration = '0s';
			try {
				hidePopover(panel);
			} finally {
				commitCloseRef.current = false;
			}
			if (!panel.isConnected) return;
			void panel.offsetWidth;
			panel.style.transitionDuration = '';
			panel.removeAttribute('data-closing');
		};

		const onBeforeToggle = (event: Event) => {
			const toggle = event as ToggleEvent;
			if (toggle.newState === 'open') {
				closeTokenRef.current += 1;
				panel.removeAttribute('data-closing');
				syncVisibleValue();
				return;
			}
			if (commitCloseRef.current || disabledRef.current) return;
			if (reopenGuardRef.current) {
				toggle.preventDefault();
				reopenGuardRef.current = false;
				return;
			}
			toggle.preventDefault();
			if (panel.hasAttribute('data-closing')) return;
			const token = ++closeTokenRef.current;
			panel.setAttribute('data-closing', '');
			void panel.offsetWidth;
			const animations = panel.getAnimations?.() ?? [];
			void Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
				finishClose(token);
			});
		};

		const onToggle = (event: Event) => {
			const open = (event as ToggleEvent).newState === 'open';
			triggerRef.current?.setAttribute('aria-expanded', open ? 'true' : 'false');
			if (!open) {
				panel.removeAttribute('data-ready');
				return;
			}
			placeRef.current();
		};

		panel.addEventListener('beforetoggle', onBeforeToggle);
		panel.addEventListener('toggle', onToggle);
		return () => {
			closeTokenRef.current += 1;
			panel.removeEventListener('beforetoggle', onBeforeToggle);
			panel.removeEventListener('toggle', onToggle);
		};
	}, []);

	const triggerPrefix = reserveIcon
		? (
			<span
				className={styles.iconSlot}
				aria-hidden
			>
				{selected?.icon}
			</span>
		)
		: selected?.icon
			? (
				<span aria-hidden>
					{selected.icon}
				</span>
			)
			: undefined;

	const triggerLabel = stableWidth
		? (
			<span className={styles.value}>
				{options.map((option) => {
					const current = option.value === value;
					return (
						<span
							key={String(option.value)}
							className={current ? undefined : styles.valueReserve}
							aria-hidden={current ? undefined : true}
						>
							{option.label}
						</span>
					);
				})}
				{placeholder
					? (
						<span
							className={selected ? styles.valueReserve : undefined}
							aria-hidden={selected ? true : undefined}
						>
							{placeholder}
						</span>
					)
					: null}
			</span>
		)
		: selected?.label ?? placeholder ?? '';

	const panelStyle = {
		'--altum-popover-anchor': anchorName,
		'--altum-popup-switch-selected': panelSelectedIndex,
		'--altum-popup-switch-count': options.length,
	} as CSSProperties;

	return (
		<div className={styles.root}>
			<Button
				rootRef={setTriggerRefs}
				id={triggerId}
				type='button'
				variant={variant}
				size={size}
				disabled={disabled}
				className={cn(styles.trigger, className)}
				prefix={triggerPrefix}
				postfix={<IconChevronUpDown aria-hidden />}
				popovertarget={disabled ? undefined : listId}
				aria-haspopup='listbox'
				aria-controls={listId}
				aria-label={ariaLabel}
				onKeyDown={onTriggerKeyDown}
				onPointerDown={onTriggerPointerDown}
			>
				{triggerLabel}
			</Button>
			<div
				ref={panelRef}
				id={listId}
				popover='auto'
				role='listbox'
				aria-orientation='vertical'
				aria-label={ariaLabel}
				aria-labelledby={ariaLabel ? undefined : triggerId}
				className={cn(styles.panel, scroll.area)}
				style={panelStyle}
				data-size={size === 'md' ? undefined : size}
				data-align={align === 'start' ? undefined : align}
				data-scroll={options.length > 6 ? ('' as const) : undefined}
				onKeyDown={onListKeyDown}
				onClick={onOptionClick}
			>
				{options.map((option, index) => (
					<PopupOption
						key={String(option.value)}
						option={option}
						optionId={`${listId}-option-${index}`}
						index={index}
						selected={visibleIndex >= 0 && index === visibleIndex}
						tabIndex={index === panelSelectedIndex ? 0 : -1}
						size={size}
						variant={variant}
					/>
				))}
			</div>
		</div>
	);
}

function PopupOption<T extends string | number>({
	option,
	optionId,
	index,
	selected,
	tabIndex,
	size,
	variant,
}: {
	option: PopupSwitchOption<T>;
	optionId: string;
	index: number;
	selected: boolean;
	tabIndex: number;
	size: NonNullable<PopupSwitchProps<T>['size']>;
	variant: NonNullable<PopupSwitchProps<T>['variant']>;
}) {
	return (
		<Button
			type='button'
			role='option'
			id={optionId}
			data-index={index}
			{...{[ROVING_ITEM_ATTR]: ''}}
			aria-selected={selected}
			tabIndex={tabIndex}
			variant={variant}
			size={size}
			fullWidth
			className={styles.option}
			prefix={option.icon
				? <span aria-hidden>
					{option.icon}
				</span>
				: undefined}
			postfix={(
				<span className={styles.chevron} aria-hidden>
					{selected ? <IconChevronUpDown /> : null}
				</span>
			)}
		>
			<span className={styles.text}>
				{option.label}
			</span>
		</Button>
	);
}
