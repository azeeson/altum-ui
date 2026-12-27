import {useCallback, type RefObject} from 'react';
import {useFallbackId} from '../core/utils/useFallbackId';

export interface FormSummaryItem {
	/** Имя поля (ключ `errors`). */
	field: string;
	/** Текст ошибки. */
	message: string;
}

export interface UseFormSummaryOptions {
	/** Ошибки из `useForm` / `FormProvider`. */
	errors: Record<string, string | undefined>;
	/** Форма для поиска первого невалидного поля. */
	formRef?: RefObject<HTMLFormElement | null>;
	/** Селектор невалидного поля. @default '[aria-invalid="true"], [data-invalid], [name]' */
	invalidSelector?: string;
}

/**
 * Итог ошибок формы и переход к первому невалидному полю.
 * Не рисует UI: верните `items` в свой `Alert`/список и повесьте `id={summaryId}`,
 * а `focusFirstError` вызовите в `onInvalid` у `handleSubmit` или после неудачной отправки.
 *
 * @example
 * const formRef = useRef<HTMLFormElement>(null);
 * const summary = useFormSummary({errors, formRef});
 * <form ref={formRef} onSubmit={handleSubmit(save, () => summary.focusFirstError())}>
 *   {summary.hasErrors && <Alert id={summary.summaryId} variant="error" title={`Ошибок: ${summary.count}`} />}
 * </form>
 */
export function useFormSummary({
	errors,
	formRef,
	invalidSelector = '[aria-invalid="true"], [data-invalid], [name]',
}: UseFormSummaryOptions) {
	const summaryId = useFallbackId(undefined, 'form-summary');
	const items: FormSummaryItem[] = Object.entries(errors)
		.filter((entry): entry is [string, string] => Boolean(entry[1]))
		.map(([field, message]) => ({
			field,
			message,
		}));

	const focusFirstError = useCallback(() => {
		const focus = () => {
			const root = formRef?.current ?? (typeof document === 'undefined' ? null : document);
			const field = root?.querySelector<HTMLElement>(invalidSelector);
			if (!field) return false;
			field.focus({preventScroll: true});
			field.scrollIntoView({block: 'center'});
			return true;
		};
		if (focus()) return true;
		/* Вызов из onInvalid идёт до коммита React: aria-invalid появляется после рендера. */
		if (typeof requestAnimationFrame === 'function') {
			requestAnimationFrame(() => {
				focus();
			});
			return true;
		}
		return false;
	}, [formRef, invalidSelector]);

	return {
		summaryId,
		items,
		messages: items.map((item) => item.message),
		count: items.length,
		hasErrors: items.length > 0,
		focusFirstError,
	};
}
