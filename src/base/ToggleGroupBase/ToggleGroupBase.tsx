import {type ComponentPropsWithoutRef, type KeyboardEvent, type ReactNode, type Ref} from 'react';
import {cn} from '../../core/utils/cn';
import {ariaIds, handleRovingFocus} from '../../core/utils/bundle';
import {useFallbackId} from '../../core/utils/useFallbackId';
import {FormMessage} from '../../components/FormMessage/FormMessage';
import styles from '../../styles/toggleGroup.module.css';

/**
 * Fieldset-группа тогглов: legend, стек, roving focus по input.
 */
export interface ToggleGroupBaseProps extends Omit<ComponentPropsWithoutRef<'fieldset'>, 'children'> {
	label?: ReactNode;
	orientation?: 'vertical' | 'horizontal';
	readOnly?: boolean;
	disabled?: boolean;
	/** Непустая строка выводит одно сообщение под стеком опций. */
	error?: boolean | React.ReactNode;
	/** После фокуса соседнего input (CheckboxGroup). */
	onMove?: (index: number) => void;
	children: ReactNode;
	/** Корень `<fieldset>`. */
	rootRef?: Ref<HTMLFieldSetElement>;
}

const INPUT_SELECTOR = 'input[type="radio"], input[type="checkbox"]';

/**
 * Общий fieldset для CheckboxGroup.
 *
 * @component
 * @example
 * <ToggleGroupBase label="Опции" orientation="vertical">{items}</ToggleGroupBase>
 */
export const ToggleGroupBase = ({
	id: providedId,
	label,
	orientation = 'vertical',
	className,
	readOnly = false,
	disabled = false,
	error,
	onKeyDown,
	onMove,
	children,
	rootRef,
	'aria-describedby': ariaDescribedBy,
	'aria-invalid': ariaInvalid,
	...rest
}: ToggleGroupBaseProps) => {
	const id = useFallbackId(providedId);
	const hasError = Boolean(error);
	const errorMessage = typeof error === 'string' && error.length > 0 ? error : undefined;
	const errorId = errorMessage ? `${id}-error` : undefined;
	const handleKeyDown = (event: KeyboardEvent<HTMLFieldSetElement>) => {
		onKeyDown?.(event);
		if (disabled || event.defaultPrevented) return;
		if (readOnly) {
			if (
				event.key === ' '
				|| event.key === 'Home'
				|| event.key === 'End'
				|| event.key.startsWith('Arrow')
			) event.preventDefault();
			return;
		}
		handleRovingFocus(event, event.currentTarget, INPUT_SELECTOR, onMove, {orientation});
	};

	return (
		<fieldset
			ref={rootRef}
			id={providedId}
			className={cn(
				styles.fieldset,
				className,
			)}
			disabled={disabled || undefined}
			data-orientation={orientation}
			data-error={hasError ? '' : undefined}
			{...rest}
			aria-invalid={hasError || ariaInvalid || undefined}
			aria-describedby={ariaIds(ariaDescribedBy, errorId)}
			onKeyDown={handleKeyDown}
		>
			{label ? (
				<legend className={styles.legend}>
					{label}
				</legend>
			) : null}
			<div className={styles.stack}>
				{children}
			</div>
			{errorMessage ? (
				<FormMessage variant='error' id={errorId}>
					{errorMessage}
				</FormMessage>
			) : null}
		</fieldset>
	);
};
