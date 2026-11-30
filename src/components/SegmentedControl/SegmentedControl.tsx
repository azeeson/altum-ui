import type {SegmentedControlProps} from './SegmentedControl.types';
export type {
	SegmentOption,
	SegmentedControlVariant,
	SegmentedControlProps,
} from './SegmentedControl.types';

import {SelectionGroup} from '../../base/SelectionGroup';
import type {ButtonGroupVariant} from '../ButtonGroup/ButtonGroup.types';
import {cn} from '../../core/utils/cn';
import styles from './SegmentedControl.module.css';

/** `pill` / `secondary` / `primary` → трек как поле, не заливка CTA. `plain` → ghost. */
function trackSurfaceVariant(
	variant: NonNullable<SegmentedControlProps['variant']>,
): ButtonGroupVariant {
	if (variant === 'pill' || variant === 'secondary' || variant === 'primary') return 'secondary';
	if (variant === 'plain') return 'ghost';
	return variant;
}

/**
 * Один активный сегмент: `SelectionGroup` (`radio`). Выбранный пункт — заливка кнопки
 * через CSS `button[aria-selected='true']` / `aria-checked` (без JS-% и без бегунка).
 * Трек и кнопки приходят от `SelectionGroup`. Числовой `value` возвращается типом опции.
 * По умолчанию используется вариант `pill`.
 *
 * @component
 * @template T
 * @example
 * <SegmentedControl
 *   itemFit="content"
 *   options={[{ label: 'День', value: 'day' }, { label: 'Неделя', value: 'week' }]}
 *   value={view}
 *   onChange={setView}
 * />
 */
export function SegmentedControl<T extends string | number>({
	options,
	value,
	onChange,
	variant = 'pill',
	size = 'md',
	itemFit = 'equal',
	orientation = 'horizontal',
	readOnly = false,
	disabled = false,
	width = 'full',
	itemRole,
	className,
	onClick,
	onKeyDown,
	role,
	'aria-label': ariaLabel,
	rootRef,
	...rest
}: SegmentedControlProps<T>) {
	return (
		<SelectionGroup
			{...rest}
			rootRef={rootRef}
			type='radio'
			role={role}
			itemRole={itemRole}
			aria-label={ariaLabel}
			className={cn(styles.track, className)}
			variant={trackSurfaceVariant(variant)}
			data-variant={variant === 'pill' ? 'pill' : undefined}
			size={size}
			width={width}
			itemFit={itemFit}
			orientation={orientation}
			disabled={disabled}
			readOnly={readOnly}
			options={options}
			value={value}
			onChange={onChange}
			onClick={onClick}
			onKeyDown={onKeyDown}
		/>
	);
}
