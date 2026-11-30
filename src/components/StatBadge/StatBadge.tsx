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
 * <StatBadge label="Задачи" value={12} variant="success" />
 */
export const StatBadge = ({
	label,
	value,
	variant = 'default',
	size = 'md',
	className,
	rootRef,
	style,
	'aria-label': ariaLabel,
	...rest
}: StatBadgeProps) => {
	const accessibleLabel = typeof label === 'string' || typeof label === 'number'
		? `${value} ${label}`
		: undefined;

	return (
		<div
			{...rest}
			ref={rootRef}
			style={style}
			className={cn(styles.statBadge, status[variant], className)}
			aria-label={ariaLabel ?? accessibleLabel}
			data-variant={variant !== 'default' ? variant : undefined}
			data-size={size === 'sm' ? 'sm' : undefined}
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
