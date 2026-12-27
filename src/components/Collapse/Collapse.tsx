import type {
	CollapseProps,
} from './Collapse.types';
export type {
	CollapseProps,
} from './Collapse.types';

import type {HTMLAttributes} from 'react';
import {cn} from '../../core/utils/cn';
import styles from './Collapse.module.css';

/**
 * Управляемое раскрытие блока по высоте: `open` переключает видимость без встроенного триггера.
 * Закрытый контент остаётся в DOM, но исключается из Tab и дерева доступности через `inert`.
 * Анимация отключается при `prefers-reduced-motion`.
 *
 * @component
 * @example
 * <Collapse open={expanded}>
 *   <Text size='sm'>Дополнительные детали секции</Text>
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
			data-collapse=''
			data-expanded={open ? '' : undefined}
			aria-hidden={!open || undefined}
			{...(!open ? {inert: ''} as HTMLAttributes<HTMLDivElement> : {})}
		>
			<div className={styles.inner}>
				{children}
			</div>
		</div>
	);
}
