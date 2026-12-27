import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';

/**
 * Вариант сообщения поля / формы (`FormMessageVariant`).
 */
export type FormMessageVariant = 'error' | 'hint' | 'success';

/** Семантический тон сообщения; новый алиас `FormMessageVariant`. */
export type FormMessageTone = FormMessageVariant;

/**
 * Свойства `FormMessage`.
 */
export interface FormMessageProps extends Omit<ComponentPropsWithoutRef<'p'>, 'color'> {
	/** @deprecated Используйте `tone`. @default 'hint' */
	variant?: FormMessageVariant;
	/** @default 'hint' */
	tone?: FormMessageTone;
	children: React.ReactNode;
	/** DOM-узел абзаца. */
	rootRef?: Ref<HTMLParagraphElement>;
}
