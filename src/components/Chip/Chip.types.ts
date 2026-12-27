import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';
import type {AltumAppearance, AltumTone, ControlSize, GroupGap} from '../../types';

/** Семантический тон чипа Altum v3.0. */
export type ChipTone = AltumTone;

/** Поверхность чипа Altum v3.0. */
export type ChipAppearance = AltumAppearance;

/** Форма чипа: обычная или pill. Поведение `selected` задаётся отдельно. */
export type ChipMode = 'chip' | 'tag';

/**
 * Свойства `Chip`.
 */
export interface ChipProps extends Omit<ComponentPropsWithoutRef<'span'>, 'onClick'> {
	/** Семантический тон. @default 'neutral' */
	tone?: ChipTone;
	/** Поверхность. @default 'soft' */
	appearance?: ChipAppearance;
	/** Форма: `chip` — обычная, `tag` — pill. @default 'chip' */
	mode?: ChipMode;
	/** Размер. @default 'md' */
	size?: ControlSize;
	/** Управляемое toggle-состояние; задаёт `aria-pressed`, если атрибут не передан явно. */
	selected?: boolean;
	children: React.ReactNode;
	onRemove?: (value?: string) => void;
	onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLSpanElement>;
	/** `mousedown` не забирает фокус у активного поля (`preventDefault`). */
	preventBlur?: boolean;
	/** Неактивное состояние: без клика/remove. */
	disabled?: boolean;
	icon?: React.ReactNode;
	/**
	 * Показывать галочку выбранного чипа. Без флага `icon` остаётся на месте,
	 * а `selected` меняет только фон и рамку. @default false
	 */
	showCheck?: boolean;
	className?: string;
	removeLabel?: string;
	/** Корень: `<button>` для интерактивного чипа без удаления, иначе `<span>`. */
	rootRef?: Ref<HTMLButtonElement | HTMLSpanElement>;
	/** Значение для делегирования клика с группы (`data-value`). */
	value?: string;
}

/**
 * Свойства `ChipGroup`.
 */
export interface ChipGroupProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'onSelect'> {
	children: React.ReactNode;
	/** Подпись группы для screen readers */
	'aria-label'?: string;
	/**
	 * Промежуток между чипами.
	 * Для плотных multi-select наборов предпочтителен `sm`.
	 * @default 'md'
	 */
	gap?: GroupGap;
	/**
	 * Делегированный выбор: клик по чипу с `value` / `data-value`.
	 * Per-chip `onClick` по-прежнему работает.
	 */
	onSelect?: (value: string) => void;
	className?: string;
	rootRef?: Ref<HTMLDivElement>;
}
