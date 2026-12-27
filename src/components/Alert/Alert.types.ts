import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';

import type {AltumTone, ControlSize, GridColSpan} from '../../types';

/** Семантический тон алерта Altum v3.0. */
export type AlertTone = AltumTone;

export type AlertLayout = 'block' | 'inline';

/**
 * Свойства `Alert`.
 */
export interface AlertProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
	/** Семантический тон. @default 'info' */
	tone?: AlertTone;
	size?: ControlSize;
	layout?: AlertLayout;
	/** Сколько колонок CSS Grid занимает алерт. */
	colSpan?: GridColSpan;
	role?: React.AriaRole;
	/** Заголовок. */
	title?: React.ReactNode;
	/** Описание под заголовком; альтернатива `children`. */
	description?: React.ReactNode;
	/**
	 * Иконка слева. По умолчанию — иконка тона (`IconInformation` /
	 * `IconCheckmark` / `IconWarning` / `IconWrong`).
	 * `null` или `false` скрывает слот.
	 */
	icon?: React.ReactNode | null;
	/** Кнопки под текстом. */
	actions?: React.ReactNode;
	onClose?: () => void;
	closeLabel?: string;
	/** DOM-узел корня. */
	rootRef?: Ref<HTMLDivElement>;
}
