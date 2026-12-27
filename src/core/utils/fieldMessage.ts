import type {ReactNode} from 'react';
import {ariaIds} from './bundle';

/**
 * Строковая подсказка поля, не пустая. Узел (`ReactNode`) сюда не попадает.
 */
export function isFieldDescriptionText(description: ReactNode): description is string {
	return typeof description === 'string' && description.length > 0;
}

/**
 * Идентификаторы ошибки и подсказки поля.
 * Строковая подсказка скрывается, когда задан `error`; узел описания остаётся слотом.
 */
export function resolveFieldMessages(
	id: string,
	options: {
		error?: boolean | ReactNode;
		description?: ReactNode;
	},
) {
	const {error, description} = options;
	const hasError = !!error;
	const isDescriptionText = isFieldDescriptionText(description);
	const hasErrorMessage = error != null && typeof error !== 'boolean' && error !== '';
	const errorId = hasErrorMessage ? `${id}-error` : undefined;
	const descriptionId = isDescriptionText && !hasError ? `${id}-description` : undefined;
	const describedBy = ariaIds(errorId, descriptionId);
	return {
		hasError,
		isDescriptionText,
		errorId,
		descriptionId,
		describedBy,
	};
}
