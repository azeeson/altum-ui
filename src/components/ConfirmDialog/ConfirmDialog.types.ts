import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';
import {ButtonProps} from '../Button/Button';
import type {ControlSize} from '../../types';

/**
 * Публичный тип `ConfirmDialogSecondaryAction`.
 */
export interface ConfirmDialogSecondaryAction {
	label: string;
	onClick: () => void;
	variant?: ButtonProps['variant'];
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
	/** `danger` — красная кнопка подтверждения для необратимых действий */
	status?: 'default' | 'danger';
	secondaryAction?: ConfirmDialogSecondaryAction;
	onConfirm: () => void;
	onOpenChange: (open: boolean) => void;
	loading?: boolean;
	/** DOM-узел поверхности диалога. */
	rootRef?: Ref<HTMLElement>;
}
