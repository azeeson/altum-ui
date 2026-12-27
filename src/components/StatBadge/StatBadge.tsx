import type {
	StatBadgeProps,
} from './StatBadge.types';
export type {
	StatBadgeProps,
} from './StatBadge.types';

import styles from './StatBadge.module.css';
import status from '../../styles/status.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Компактный блок метрики «подпись + значение» для дашбордов и профилей.
 *
 * @component
 * @example
 * <StatBadge label="Задачи" value={12} variant="success" align="start" />
 */
export const StatBadge = ({
	label,
	value,
	variant = 'default',
	tone,
	size = 'md',
	align = 'start',
	className,
	rootRef,
	style,
	'aria-label': ariaLabel,
	...rest
}: StatBadgeProps) => {
	const accessibleLabel = typeof label === 'string' || typeof label === 'number'
		? `${value} ${label}`
		: undefined;
	const resolvedTone = tone ?? (
		variant === 'default' ? 'neutral' : variant === 'error' ? 'danger' : variant
	);
	const statusClass = resolvedTone === 'danger'
		? status.error
		: resolvedTone === 'neutral' ? undefined : status[resolvedTone];

	return (
		<div
			{...rest}
			ref={rootRef}
			style={style}
			className={cn(styles.statBadge, statusClass, className)}
			aria-label={ariaLabel ?? accessibleLabel}
			data-tone={resolvedTone !== 'neutral' ? resolvedTone : undefined}
			data-variant={variant !== 'default' ? variant : undefined}
			data-size={size !== 'md' ? size : undefined}
			data-align={align !== 'start' ? align : undefined}
		>
			<span className={styles.value}>
				{value}
			</span>
			<span className={styles.label}>
				{label}
			</span>
		</div>
	);
};
