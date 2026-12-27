import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';
import type {AltumAppearance, AltumTone} from '../../types';

/** Семантический тон бейджа Altum v3.0. */
export type BadgeTone = AltumTone;

/** Поверхность бейджа Altum v3.0. */
export type BadgeAppearance = AltumAppearance;

export type BadgeSize = 'sm' | 'md' | 'lg';

export type BadgePosition = 'overlay' | 'standalone';

/**
 * Свойства `Badge`.
 */
export interface BadgeProps extends ComponentPropsWithoutRef<'div'> {
	/** Текст / число бейджа. `children` — якорь overlay. */
	label?: React.ReactNode;
	/** Компактный индикатор без числа — только точка */
	dot?: boolean;
	/** Семантический тон. @default 'danger' */
	tone?: BadgeTone;
	/** Поверхность. @default 'soft' */
	appearance?: BadgeAppearance;
	/** @default 'md' */
	size?: BadgeSize;
	/**
	 * `standalone` — inline-бейдж без children / без absolute.
	 * @default overlay если есть children, иначе standalone
	 */
	position?: BadgePosition;
	/**
	 * Ограничивает числовой `label`: при превышении показывает `{max}+`.
	 * `false` — не ограничивать. По умолчанию `99`, если `label` — число.
	 */
	max?: number | false;
	/** Корень: `span` у standalone, `div` у overlay. */
	rootRef?: Ref<HTMLElement>;
}
