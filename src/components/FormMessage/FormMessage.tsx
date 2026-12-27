import type {FormMessageProps} from './FormMessage.types';
export type {
	FormMessageVariant,
	FormMessageTone,
	FormMessageProps,
} from './FormMessage.types';

import fieldMessage from '../../styles/fieldMessage.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Inline-сообщение под полем или над формой: подсказка, ошибка, успех.
 *
 * @component
 * @example
 * <FormMessage variant="error">{errors.email}</FormMessage>
 */
export function FormMessage({
	variant = 'hint',
	tone,
	className,
	role,
	children,
	rootRef,
	...rest
}: FormMessageProps) {
	const resolvedTone = tone ?? variant;

	return (
		<p
			{...rest}
			ref={rootRef}
			className={cn(fieldMessage.message, className)}
			data-tone={resolvedTone !== 'hint' ? resolvedTone : undefined}
			data-variant={resolvedTone !== 'hint' ? resolvedTone : undefined}
			data-field-message=''
			role={role ?? (resolvedTone === 'error' ? 'alert' : undefined)}
		>
			{children}
		</p>
	);
}
