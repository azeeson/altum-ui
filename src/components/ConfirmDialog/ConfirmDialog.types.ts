import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';
import type {ButtonAppearance, ButtonTone} from '../Button/Button';
import type {ControlSize} from '../../types';

/**
 * Публичный тип `ConfirmDialogSecondaryAction`.
 */
export interface ConfirmDialogSecondaryAction {
	label: string;
	onClick: () => void;
	/** Семантический тон дополнительного действия. @default 'neutral' */
	tone?: ButtonTone;
	/** Поверхность дополнительного действия. @default 'outline' */
	appearance?: ButtonAppearance;
	disabled?: boolean;
}

/**
 * Свойства `ConfirmDialog`.
 */
export interface ConfirmDialogProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title' | 'children'> {
	open: boolean;
	title: React.ReactNode;
	size?: ControlSize;
	message: React.ReactNode;
	confirmLabel?: string;
	cancelLabel?: string;
	/** Тон подтверждения: `danger` — красная кнопка. */
	tone?: 'brand' | 'danger';
	/** Семантический тон кнопки подтверждения. @default 'danger' при status/tone=danger, иначе 'brand' */
	confirmTone?: ButtonTone;
	/** Поверхность кнопки подтверждения. @default 'solid' */
	confirmAppearance?: ButtonAppearance;
	/** @deprecated Используйте `tone`. */
	status?: 'default' | 'danger';
	secondaryAction?: ConfirmDialogSecondaryAction;
	onConfirm: () => void;
	onOpenChange: (open: boolean) => void;
	loading?: boolean;
	/** DOM-узел поверхности диалога. */
	rootRef?: Ref<HTMLElement>;
}
