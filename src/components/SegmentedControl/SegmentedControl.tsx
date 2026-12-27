import type {
	SegmentedControlMultipleProps,
	SegmentedControlSingleProps,
} from './SegmentedControl.types';
export type {
	SegmentOption,
	SegmentedControlVariant,
	SegmentedControlProps,
} from './SegmentedControl.types';

import {
	type CSSProperties,
	type KeyboardEvent,
	type Ref,
	type MouseEvent,
	type ReactNode,
	useLayoutEffect,
	useState,
} from 'react';
import {
	isSelectionSelected,
	SELECTION_SELECTED_ATTR,
	SELECTION_TOKEN_ATTR,
	SELECTION_VALUE_ATTR,
	useSelectionRoot,
} from '../../base/SelectionGroup';
import {uEvMerge} from '../../core/utils/bundle';
import {cn} from '../../core/utils/cn';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {VisuallyHidden} from '../VisuallyHidden/VisuallyHidden';
import focusRing from '../../styles/focusRing.module.css';
import styles from './SegmentedControl.module.css';

type SegmentedControlRuntimeProps<T extends string | number> = Omit<
	SegmentedControlSingleProps<T>,
	'multiple' | 'value' | 'defaultValue' | 'onChangeValue'
> & {
	multiple?: boolean;
	value?: T | T[];
	defaultValue?: T | T[];
	onChangeValue?: ((value: T) => void) | ((value: T[]) => void);
};

/**
 * Переключатель одного или нескольких значений с нативными кнопками,
 * roving focus и ролями radio/checkbox/tab.
 * Числовые значения восстанавливаются по исходной опции. Вариант по умолчанию — `secondary`.
 *
 * @component
 * @template T
 * @example
 * <SegmentedControl
 *   itemFit="content"
 *   options={[{ label: 'День', value: 'day' }, { label: 'Неделя', value: 'week' }]}
 *   value={view}
 *   onChangeValue={setView}
 * />
 */
export function SegmentedControl<T extends string | number>(
	props: SegmentedControlSingleProps<T>,
): ReactNode;
export function SegmentedControl<T extends string | number>(
	props: SegmentedControlMultipleProps<T>,
): ReactNode;
export function SegmentedControl<T extends string | number>({
	options,
	value,
	defaultValue,
	onChangeValue,
	multiple,
	variant = 'secondary',
	size = 'md',
	itemFit = 'equal',
	orientation = 'horizontal',
	readOnly = false,
	disabled = false,
	width = 'auto',
	itemRole,
	className,
	onClick,
	onKeyDown,
	role,
	rootRef,
	...rest
}: SegmentedControlRuntimeProps<T>): ReactNode {
	const isMultiple = multiple === true;
	const selectionType = isMultiple ? 'checkbox' : 'radio';
	const selection = useSelectionRoot<T | readonly T[]>({
		type: selectionType,
		value: value as T | readonly T[] | undefined,
		defaultValue: defaultValue as T | readonly T[] | undefined,
		onChangeValue: onChangeValue as ((next: T | readonly T[]) => void) | undefined,
		resolveValue: (_itemValue, itemToken) => {
			if (itemToken === null || !/^\d+$/.test(itemToken)) return undefined;
			return options[Number(itemToken)]?.value;
		},
		disabled,
		readOnly,
		orientation,
	});
	const tab = itemRole === 'tab';
	const [trackNode, setTrackRef] = useJoinedRef<HTMLDivElement>(
		rootRef as Ref<HTMLDivElement> | undefined,
	);
	const [indicator, setIndicator] = useState<{
		x: number;
		y: number;
		width: number;
		height: number;
	} | null>(null);
	useLayoutEffect(() => {
		const track = trackNode.current;
		if (!track || isMultiple) return;
		const update = () => {
			const selected = track.querySelector<HTMLElement>(':scope > button[data-selected]');
			if (!selected) {
				setIndicator(null);
				return;
			}
			const next = {
				x: selected.offsetLeft,
				y: selected.offsetTop,
				width: selected.offsetWidth,
				height: selected.offsetHeight,
			};
			setIndicator((prev) => (
				prev
				&& prev.x === next.x
				&& prev.y === next.y
				&& prev.width === next.width
				&& prev.height === next.height
					? prev
					: next
			));
		};
		update();
		const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
		resize?.observe(track);
		for (const child of Array.from(track.children)) {
			if (child instanceof HTMLElement) resize?.observe(child);
		}
		window.addEventListener('resize', update);
		return () => {
			resize?.disconnect();
			window.removeEventListener('resize', update);
		};
	}, [
		trackNode,
		isMultiple,
		selection.value,
		options,
		orientation,
		size,
		width,
		itemFit,
		variant
	]);
	const handleClick = uEvMerge<MouseEvent<HTMLDivElement>>(onClick, selection.onClick);
	const handleKeyDown = uEvMerge<KeyboardEvent<HTMLDivElement>>(onKeyDown, selection.onKeyDown);
	const selectedEnabledIndex = options.findIndex((option) => (
		!disabled
		&& !option.disabled
		&& isSelectionSelected(selectionType, selection.value, option.value)
	));
	const firstEnabledIndex = options.findIndex((option) => !disabled && !option.disabled);
	const tabStopIndex = selectedEnabledIndex < 0 ? firstEnabledIndex : selectedEnabledIndex;
	const items = options.map((option, index) => {
		const selected = isSelectionSelected(selectionType, selection.value, option.value);
		const off = disabled || Boolean(option.disabled);
		const autoIconOnly = Boolean(option.iconOnly && option.icon);
		const label = autoIconOnly && typeof option.label !== 'string'
			? (
				<VisuallyHidden>
					{option.label}
				</VisuallyHidden>
			)
			: option.label;
		const optionProps = {
			id: option.id,
			role: itemRole ?? (isMultiple ? 'checkbox' : 'radio'),
			...(tab ? {'aria-selected': selected} : {'aria-checked': selected}),
			'aria-controls': option.controls,
			'aria-label': autoIconOnly && typeof option.label === 'string' ? option.label : undefined,
			tabIndex: !off && (isMultiple || index === tabStopIndex) ? 0 : -1,
			[SELECTION_VALUE_ATTR]: String(option.value),
			[SELECTION_TOKEN_ATTR]: String(index),
			[SELECTION_SELECTED_ATTR]: selected ? '' as const : undefined,
			'data-icon-only': option.iconOnly ? '' as const : undefined,
			disabled: off || undefined,
			'aria-disabled': off || undefined,
		};
		return (
			<button
				key={`${option.value}-${index}`}
				type='button'
				className={cn(styles.segment, focusRing.outerDouble)}
				data-variant={variant}
				{...optionProps}
			>
				<span className={styles.segmentLabel}>
					{option.icon}
					{autoIconOnly && typeof option.label === 'string' ? null : label == null || label === '' ? null : (
						<span className={styles.segmentText}>
							{label}
						</span>
					)}
				</span>
			</button>
		);
	});

	const vertical = orientation === 'vertical';
	const indicatorStyle = indicator
		? ({
			'--local-thumb-x': tab && vertical
				? `${indicator.x + indicator.width - 2}px`
				: `${indicator.x}px`,
			'--local-thumb-y': tab && !vertical
				? `${indicator.y + indicator.height - 2}px`
				: `${indicator.y}px`,
			'--local-thumb-width': tab && vertical
				? '2px'
				: `${indicator.width}px`,
			'--local-thumb-height': tab && !vertical
				? '2px'
				: `${indicator.height}px`,
		} as CSSProperties)
		: undefined;

	return (
		<div
			{...rest}
			{...selection.dataProps}
			ref={setTrackRef}
			role={role ?? (tab ? 'tablist' : isMultiple ? 'group' : 'radiogroup')}
			className={cn(styles.track, className)}
			data-variant={variant}
			data-size={size}
			data-width={width}
			data-fit={itemFit}
			data-orientation={orientation}
			data-multiple={isMultiple ? '' : undefined}
			data-tab-list={tab ? '' : undefined}
			aria-orientation={orientation}
			aria-readonly={selection.isReadOnly || undefined}
			aria-disabled={disabled || undefined}
			onClick={handleClick}
			onKeyDown={handleKeyDown}
		>
			{!isMultiple && indicator ? (
				<span
					aria-hidden
					className={styles.thumb}
					data-indicator={tab ? 'line' : 'thumb'}
					style={indicatorStyle}
				/>
			) : null}
			{items}
		</div>
	);
}
