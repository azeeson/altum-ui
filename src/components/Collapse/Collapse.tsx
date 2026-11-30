import type {
	CollapseProps,
} from './Collapse.types';
export type {
	CollapseProps,
} from './Collapse.types';

import styles from './Collapse.module.css';
import {cn} from '../../core/utils/cn';
import type {HTMLAttributes} from 'react';

/**
 * Плавное раскрытие и сворачивание блока по высоте.
 * Анимация гасится системным `prefers-reduced-motion`.
 * Закрытый блок исключается из Tab и скринридеров атрибутом `inert`.
 *
 * @component
 * @example
 * <Collapse open={expanded}>
 *   <p>Дополнительные детали секции</p>
 * </Collapse>
 */
export function Collapse({
	open,
	children,
	className,
	rootRef,
	...rest
}: CollapseProps) {
	return (
		<div
			{...rest}
			ref={rootRef}
			className={cn(styles.root, className)}
			aria-hidden={!open}
			{...({inert: !open ? '' : undefined} as unknown as HTMLAttributes<HTMLDivElement>)}
			data-expanded={open ? '' : undefined}
		>
			<div className={styles.inner}>
				{children}
			</div>
		</div>
	);
}
