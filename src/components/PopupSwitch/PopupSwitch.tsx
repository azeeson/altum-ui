import type {PopupSwitchProps} from './PopupSwitch.types';
export type {
	PopupSwitchAlign,
	PopupSwitchOption,
	PopupSwitchProps,
	PopupSwitchTone,
	PopupSwitchAppearance,
	PopupSwitchWidth,
} from './PopupSwitch.types';

import {
	useCallback,
	useLayoutEffect,
	useRef,
	useState,
	type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import {Button} from '../Button/Button';
import {Popover} from '../Popover/Popover';
import {Listbox} from '../Listbox/Listbox';
import {IconChevronUpDown} from '../../icons/icons/IconChevronUpDown';
import {useControlledStateWithCallback} from '../../hooks/useControlledState';
import {useFallbackId} from '../../core/utils/useFallbackId';
import {cn} from '../../core/utils/cn';
import scroll from '../../styles/scrollable.module.css';
import focusRing from '../../styles/focusRing.module.css';
import {uEvMerge, uRef} from '../../core/utils/bundle';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {hidePopover, isPopoverOpen, popoverDomId, showPopover} from '../../core/utils/popover';
import styles from './PopupSwitch.module.css';

function alignSelected(panel: HTMLDivElement, trigger: HTMLButtonElement, index: number) {
	const scroller = panel.querySelector<HTMLElement>('[role="listbox"]') ?? panel;
	const selected = panel.querySelector<HTMLElement>(`[data-index="${index}"]`)
		?? panel.querySelector<HTMLElement>('[role="option"]');
	const itemTop = selected?.offsetTop ?? 0;
	if (scroller.scrollHeight - scroller.clientHeight > 0) scroller.setAttribute('data-scroll', '');
	else scroller.removeAttribute('data-scroll');
	const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
	const triggerTop = trigger.getBoundingClientRect().top;
	const scrollerTop = scroller.getBoundingClientRect().top;
	scroller.scrollTop = Math.min(
		Math.max(itemTop + scroller.clientTop - (triggerTop - scrollerTop), 0),
		maxScroll,
	);
}

function clearClosePin(node: HTMLDivElement) {
	node.style.removeProperty('position-anchor');
	node.style.removeProperty('inset-block-start');
	node.style.removeProperty('inset-inline-start');
	node.style.removeProperty('inset-inline-end');
	node.style.removeProperty('width');
	node.style.removeProperty('min-width');
	node.style.removeProperty('justify-self');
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
 *   onChangeValue={setPeriod}
 * />
 */
export function PopupSwitch<T extends string | number = string>({
	value,
	defaultValue,
	options,
	onChangeValue,
	disabled = false,
	className,
	placeholder,
	label,
	size = 'md',
	tone = 'neutral',
	appearance = 'outline',
	width = 'auto',
	align = 'start',
	rootRef,
	onKeyDown,
	'aria-label': ariaLabel,
	...rest
}: PopupSwitchProps<T>) {
	const listId = popoverDomId(useFallbackId());
	const triggerId = `${listId}-trigger`;
	const [selectedValue, setSelectedValue] = useControlledStateWithCallback<T>(
		value,
		defaultValue ?? options[0]?.value ?? ('' as T),
		onChangeValue,
	);
	const [triggerRef, setTriggerRefs] = useJoinedRef(rootRef);
	const [panel, setPanel] = useState<HTMLDivElement | null>(null);
	const setPanelRef = useCallback((node: HTMLElement | null) => {
		setPanel(node instanceof HTMLDivElement ? node : null);
	}, []);
	const selectedIndex = options.findIndex((option) => option.value === selectedValue);
	const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;
	const activeIndex = selectedIndex >= 0 && !selected?.disabled
		? selectedIndex
		: options.findIndex((option) => !option.disabled);
	const activeIndexRef = useRef(activeIndex);
	activeIndexRef.current = activeIndex;
	const isClosingRef = useRef(false);
	const stableWidth = width === 'options';
	const reserveIcon = stableWidth && options.some((option) => option.icon != null);
	const iconSwitch = selected != null
		&& (selected.label == null || selected.label === '')
		&& (!stableWidth || options.every((option) => option.label == null || option.label === ''));

	const listboxOptions = options.map((option, index) => ({
		value: String(option.value),
		label: option.label,
		textValue: typeof option.label === 'string' ? option.label : String(option.value),
		disabled: option.disabled,
		sourceIndex: index,
		buttonProps: {
			className: focusRing.inset,
		},
	}));

	const applyPanelState = useCallback((node: HTMLDivElement) => {
		node.setAttribute('aria-orientation', 'vertical');
		node.style.setProperty('--altum-popup-switch-count', String(options.length));
		if (!isClosingRef.current && !isPopoverOpen(node)) {
			node.style.setProperty('--altum-popup-switch-selected', String(Math.max(0, activeIndex)));
		}
		if (size === 'md') node.removeAttribute('data-size');
		else node.setAttribute('data-size', size);
		node.setAttribute('data-appearance', appearance);
		if (width === 'options') node.setAttribute('data-width', 'options');
		else node.removeAttribute('data-width');
		if (align === 'start') node.removeAttribute('data-align');
		else node.setAttribute('data-align', align);
	}, [
		activeIndex,
		align,
		appearance,
		options.length,
		size,
		width
	]);

	useLayoutEffect(() => {
		if (panel) applyPanelState(panel);
	}, [panel, applyPanelState]);

	useLayoutEffect(() => {
		if (!panel) return;
		const expanded = isPopoverOpen(panel);
		triggerRef.current?.setAttribute('aria-expanded', expanded ? 'true' : 'false');
		triggerRef.current?.toggleAttribute('data-selected', expanded);
	}, [panel, triggerRef]);

	useLayoutEffect(() => {
		if (!panel) return;
		const onBeforeToggle = (event: Event) => {
			if ((event as Event & {newState?: string}).newState !== 'open') return;
			isClosingRef.current = false;
			clearClosePin(panel);
			panel.style.setProperty('--altum-popup-switch-selected', String(Math.max(0, activeIndexRef.current)));
		};
		panel.addEventListener('beforetoggle', onBeforeToggle);
		return () => {
			panel.removeEventListener('beforetoggle', onBeforeToggle);
		};
	}, [panel]);

	const selectAt = (index: number) => {
		const option = options[index];
		if (!option || option.disabled) return;
		isClosingRef.current = true;
		if (panel && isPopoverOpen(panel)) {
			const rect = panel.getBoundingClientRect();
			panel.style.setProperty('position-anchor', 'none');
			panel.style.insetBlockStart = `${rect.top}px`;
			panel.style.insetInlineStart = `${rect.left}px`;
			panel.style.insetInlineEnd = 'auto';
			panel.style.width = `${rect.width}px`;
			panel.style.minWidth = `${rect.width}px`;
			panel.style.justifySelf = 'start';
		}
		setSelectedValue(option.value);
		hidePopover(panel);
	};

	const onTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
		if (disabled) return;
		if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
		event.preventDefault();
		showPopover(panel);
	};

	const handleOpenChange = (next: boolean) => {
		const trigger = triggerRef.current;
		trigger?.setAttribute('aria-expanded', next ? 'true' : 'false');
		trigger?.toggleAttribute('data-selected', next);
		if (!next || !panel) return;
		isClosingRef.current = false;
		clearClosePin(panel);
		panel.style.setProperty('--altum-popup-switch-selected', String(Math.max(0, activeIndex)));
		if (activeIndex < 0 || !trigger) return;
		alignSelected(panel, trigger, activeIndex);
		panel.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)?.focus({preventScroll: true});
	};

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

	const triggerLabel = iconSwitch
		? null
		: stableWidth
			? (
				<span className={styles.value}>
					{options.map((option) => {
						const current = option.value === selectedValue;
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

	const selectedLabel = typeof selected?.label === 'string' ? selected.label : undefined;
	const accessibleLabel = label ?? ariaLabel;
	const triggerAriaLabel = accessibleLabel ?? selectedLabel ?? placeholder ?? '';
	return (
		<div
			className={styles.root}
			data-size={size === 'md' ? undefined : size}
		>
			<Popover
				id={listId}
				variant='plain'
				trigger={(props, ref) => (
					<Button
						{...rest}
						{...props}
						rootRef={uRef(setTriggerRefs, ref)}
						id={triggerId}
						type='button'
						tone={tone}
						appearance={appearance}
						size={size}
						disabled={disabled}
						iconOnly={iconSwitch}
						data-icon-switch={iconSwitch ? ('' as const) : undefined}
						className={cn(styles.trigger, className)}
						prefix={triggerPrefix}
						postfix={<IconChevronUpDown className={styles.triggerChevron} aria-hidden />}
						aria-haspopup='listbox'
						aria-controls={listId}
						aria-label={iconSwitch ? triggerAriaLabel : accessibleLabel}
						onKeyDown={uEvMerge(onKeyDown, onTriggerKeyDown)}
					>
						{triggerLabel}
					</Button>
				)}
				panelRef={setPanelRef}
				role='presentation'
				className={cn(styles.panel, scroll.area)}
				onOpenChange={handleOpenChange}
			>
				<Listbox
					options={listboxOptions}
					value={[String(selectedValue)]}
					navigation='roving'
					showCheck={false}
					aria-label={accessibleLabel}
					aria-labelledby={accessibleLabel ? undefined : triggerId}
					onSelect={(nextValue) => {
						const nextIndex = listboxOptions.findIndex((option) => option.value === nextValue);
						if (nextIndex >= 0) selectAt(nextIndex);
					}}
					customRenderOption={(option: (typeof listboxOptions)[number]) => {
						const source = options[(option as (typeof listboxOptions)[number]).sourceIndex];
						if (!source) return null;
						return (
							<>
								{source.icon
									? (
										<span aria-hidden>
											{source.icon}
										</span>
									)
									: null}
								<span className={styles.text}>
									{source.label}
								</span>
								<span
									className={styles.chevron}
									aria-hidden
								>
									{source.value === selectedValue ? <IconChevronUpDown /> : null}
								</span>
							</>
						);
					}}
				/>
			</Popover>
		</div>
	);
}
