import type {ChangeEvent, SyntheticEvent} from 'react';
import type {ToggleControlBaseProps} from './ToggleControlBase.types';
import {cn} from '../../core/utils/cn';
import {ariaIds} from '../../core/utils/bundle';
import {useFallbackId} from '../../core/utils/useFallbackId';
import {FormMessage} from '../../components/FormMessage/FormMessage';
import styles from './ToggleControlBase.module.css';
import gridSpan from '../../styles/gridSpan.module.css';

export type {
	ToggleControlAlign,
	ToggleControlBaseProps,
} from './ToggleControlBase.types';

const preventReadOnly = (event: SyntheticEvent) => {
	event.preventDefault();
};

/**
 * Каркас тоггла: `<label>` + скрытый нативный input + визуальный box.
 * Chrome бокса навешивает продукт.
 *
 * @component
 * @example
 * <ToggleControlBase type="checkbox" label="Согласен" checked={on} onChangeValue={setOn} />
 */
export const ToggleControlBase = ({
	id: providedId,
	size = 'md',
	colSpan,
	align = 'center',
	boxClassName,
	labelClassName,
	inputClassName,
	labelSide = 'end',
	readOnly = false,
	disabled,
	error,
	label,
	labelHidden = false,
	boxContent,
	className,
	style,
	rootRef,
	inputRef,
	labelProps,
	onChange,
	onChangeValue,
	onClick,
	'aria-describedby': ariaDescribedBy,
	'aria-invalid': ariaInvalid,
	...inputProps
}: ToggleControlBaseProps) => {
	const id = useFallbackId(providedId || undefined);
	const hasLabel = !labelHidden && label != null && label !== false && label !== '';
	const hasError = Boolean(error);
	const errorMessage = error != null && typeof error !== 'boolean' ? error : undefined;
	const errorId = errorMessage ? `${id}-error` : undefined;
	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		onChange?.(event);
		onChangeValue?.(event.target.checked);
	};
	const control = (
		<label
			{...labelProps}
			ref={rootRef}
			htmlFor={id}
			className={cn(
				styles.root,
				gridSpan.span,
				className,
			)}
			style={style}
			data-col-span={colSpan && colSpan !== 1 ? colSpan : undefined}
			data-size={size !== 'md' ? size : undefined}
			data-error={hasError ? '' : undefined}
			data-align={align !== 'center' ? align : undefined}
			data-label-side={labelSide !== 'end' ? labelSide : undefined}
		>
			<input
				ref={inputRef}
				id={id}
				className={cn(styles.input, inputClassName)}
				disabled={disabled}
				aria-readonly={readOnly || undefined}
				{...inputProps}
				aria-invalid={hasError || ariaInvalid || undefined}
				aria-describedby={ariaIds(ariaDescribedBy, errorId)}
				onChange={readOnly ? preventReadOnly : handleChange}
				onClick={readOnly ? preventReadOnly : onClick}
			/>
			<span className={cn(styles.box, boxClassName)}>
				{boxContent}
			</span>
			{hasLabel ? <span className={cn(styles.labelText, labelClassName)}>
				{label}
			</span> : null}
		</label>
	);

	if (!errorMessage) return control;

	return (
		<div
			className={cn(styles.container, gridSpan.span)}
			data-col-span={colSpan && colSpan !== 1 ? colSpan : undefined}
			data-size={size !== 'md' ? size : undefined}
		>
			{control}
			<FormMessage variant='error' id={errorId}>
				{errorMessage}
			</FormMessage>
		</div>
	);
};
