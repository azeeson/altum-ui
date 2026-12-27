import type {
	BadgeProps,
} from './Badge.types';
export type {
	BadgeTone,
	BadgeAppearance,
	BadgeSize,
	BadgePosition,
	BadgeProps,
} from './Badge.types';

import type {ReactNode, Ref} from 'react';
import surface from '../../styles/surfaceRecipe.module.css';
import styles from './Badge.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Числовой `label` режется до `{max}+`. Узел остаётся узлом.
 */
function badgeGlyph(label: ReactNode, dot: boolean, max: number | false | undefined): ReactNode {
	if (dot || label == null) return null;
	if (typeof label !== 'number' || !Number.isFinite(label)) return label;
	const cap = max === false ? null : (max ?? 99);
	return cap != null && label > cap ? `${cap}+` : label;
}

/**
 * Индикатор: overlay на children или standalone; размеры sm/md/lg.
 * Цвет — `tone`, поверхность — `appearance`; `dot` рисует точку.
 *
 * @component
 * @example
 * <Badge label={3} size="md"><ButtonIcon tone='neutral' appearance='ghost' /></Badge>
 * <Badge label="Бета" position="standalone" tone="info" />
 */
export const Badge = ({
	label,
	dot = false,
	tone = 'danger',
	appearance = 'soft',
	size = 'md',
	position: positionProp,
	max,
	children,
	className,
	rootRef,
	...rest
}: BadgeProps) => {
	const isOverlay = children != null && positionProp !== 'standalone';
	const resolvedDot = dot;
	const showMark = label !== undefined || resolvedDot;
	const glyph = badgeGlyph(label, resolvedDot, max);
	const markProps = {
		'data-tone': tone,
		'data-appearance': appearance,
		'data-size': size !== 'md' ? size : undefined,
		'data-dot': resolvedDot ? '' as const : undefined,
		'data-position': isOverlay ? 'overlay' as const : undefined,
		className: cn(styles.badge, surface.surface, !isOverlay && className),
	};

	if (!isOverlay) {
		if (!showMark) return null;
		return (
			<span
				ref={rootRef as Ref<HTMLSpanElement> | undefined}
				{...markProps}
				{...rest}
			>
				{glyph}
			</span>
		);
	}

	return (
		<div
			ref={rootRef as Ref<HTMLDivElement> | undefined}
			className={cn(styles.wrap, className)}
			{...rest}
		>
			{children}
			{showMark ? (
				<span {...markProps}>
					{glyph}
				</span>
			) : null}
		</div>
	);
};
