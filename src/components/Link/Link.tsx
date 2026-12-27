import type {
	LinkProps,
} from './Link.types';
export type {
	LinkVariant,
	LinkSize,
	LinkStatus,
	LinkTone,
	LinkProps,
} from './Link.types';

import type {ElementType} from 'react';
import unstyled from '../../styles/unstyledControl.module.css';
import focusRing from '../../styles/focusRing.module.css';
import styles from './Link.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Стилизованная текстовая ссылка с вариантами, размерами и hover/focus дизайн-системы.
 * Цвета читают `--altum-color-link-*`.
 *
 * Полиморфный `as`: по умолчанию нативный `<a>`, для роутера — `as={RouterLink} to=…`.
 * `ref` выбранного корня приходит через `rootRef`.
 *
 * @component
 * @example
 * <Link href="/docs" variant="secondary" size="sm">Документация</Link>
 * @example
 * <Link as={RouterLink} to="/docs">Документация</Link>
 */
export const Link = <T extends ElementType = 'a'>({
	as,
	variant = 'primary',
	status,
	tone,
	size,
	weight,
	className,
	children,
	target,
	rel,
	rootRef,
	...props
}: LinkProps<T>) => {
	const Component = (as ?? 'a') as ElementType;
	const resolvedRel = target === '_blank' ? (rel ?? 'noopener noreferrer') : rel;
	const resolvedTone = tone ?? status ?? 'default';

	return (
		<Component
			ref={rootRef}
			className={cn(unstyled.control, focusRing.outerDouble, styles.link, className)}
			target={target}
			rel={resolvedRel}
			data-variant={variant !== 'primary' ? variant : undefined}
			data-tone={resolvedTone === 'danger' ? 'danger' as const : undefined}
			data-status={resolvedTone === 'danger' ? 'danger' as const : undefined}
			data-size={size || undefined}
			data-weight={weight || undefined}
			{...props}
		>
			{children}
		</Component>
	);
};
