import type {EmptyStateProps} from './EmptyState.types';
export type {EmptyStateSize, EmptyStateProps} from './EmptyState.types';

import styles from './EmptyState.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Заглушка пустого списка или раздела с иконкой, текстом и действием.
 *
 * @component
 * @example
 * <EmptyState size="sm" title="Нет задач" description="Создайте первую задачу." />
 */
export function EmptyState({
	icon,
	title,
	description,
	action,
	size = 'md',
	className,
	rootRef,
	...rest
}: EmptyStateProps) {
	return (
		<div
			ref={rootRef}
			{...rest}
			className={cn(styles.emptyState, className)}
			data-size={size !== 'md' ? size : undefined}
		>
			{icon ? (
				<div className={styles.icon}>
					{icon}
				</div>
			) : null}
			<h3 className={styles.title}>
				{title}
			</h3>
			{description ? (
				<p className={styles.description}>
					{description}
				</p>
			) : null}
			{action ? (
				<div className={styles.action}>
					{action}
				</div>
			) : null}
		</div>
	);
}
