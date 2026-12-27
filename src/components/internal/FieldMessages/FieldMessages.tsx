import type {ReactNode} from 'react';
import {FormMessage} from '../../FormMessage/FormMessage';
import {isFieldDescriptionText} from '../../../core/utils/fieldMessage';

export interface FieldMessagesProps {
	description?: ReactNode;
	error?: boolean | ReactNode;
	descriptionId?: string;
	errorId?: string;
}

/**
 * Футер поля: строковая подсказка, ошибка и произвольный узел описания.
 * Один порядок для `TextField`, `PinInput`, `DateRangeField` и производных.
 * Строковая подсказка уступает место ошибке; узел описания остаётся слотом.
 */
export function FieldMessages({
	description,
	error,
	descriptionId,
	errorId,
}: FieldMessagesProps) {
	const isDescriptionText = isFieldDescriptionText(description);
	return (
		<>
			{isDescriptionText && !error ? (
				<FormMessage id={descriptionId}>
					{description}
				</FormMessage>
			) : null}
			{error != null && typeof error !== 'boolean' ? (
				<FormMessage variant='error' id={errorId}>
					{error}
				</FormMessage>
			) : null}
			{!isDescriptionText ? description : null}
		</>
	);
}
