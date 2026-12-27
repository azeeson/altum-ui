import type {
	FieldBaseButtonProps,
	FieldBaseIconProps,
	TextFieldAs,
	TextFieldProps,
} from './TextField.types';
export type {
	ControlSize,
	FieldWidth,
	FieldBaseProps,
	FieldBaseButtonProps,
	FieldBaseIconProps,
	TextFieldAs,
	TextFieldRef,
	TextFieldProps,
} from './TextField.types';

import {
	type ChangeEvent,
	type ComponentPropsWithRef,
	type FocusEventHandler,
	type MouseEvent,
	type ReactNode,
	type Ref,
} from 'react';
import styles from './TextField.module.css';
import unstyled from '../../styles/unstyledControl.module.css';
import fieldChrome from '../../styles/fieldChrome.module.css';
import focusRing from '../../styles/focusRing.module.css';
import {cn} from '../../core/utils/cn';
import {IconCross} from '../../icons/icons/IconCross';
import {useLocale} from '../../locales/localeContext';
import {FieldMessages} from '../internal/FieldMessages/FieldMessages';
import {FieldChrome} from '../internal/FieldChrome/FieldChrome';
import {getFormControlState} from '../../core/utils/form';
import {useFallbackId} from '../../core/utils/useFallbackId';
import {ariaIds, uEv} from '../../core/utils/bundle';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {resolveFieldMessages} from '../../core/utils/fieldMessage';
import {commonRu as ru_common} from '../../locales/domains/common';
import {useThemeOptional} from '../ThemeProvider/themeContext';

const localeFallback = {
	common: ru_common,
};

type TextFieldRenderProps = Omit<
	TextFieldProps<'input'>,
	'as' | 'inputRef' | 'children' | 'onFocus' | 'onBlur'
> & {
	as?: TextFieldAs;
	inputRef?: Ref<HTMLElement | null>;
	rows?: number;
	children?: ReactNode;
	onFocus?: FocusEventHandler<HTMLElement>;
	onBlur?: FocusEventHandler<HTMLElement>;
};

type CombinedControlProps = ComponentPropsWithRef<'input'>
	& ComponentPropsWithRef<'textarea'>
	& ComponentPropsWithRef<'button'>
	& ComponentPropsWithRef<'div'>;

const preventDefaultMouseDown = uEv<MouseEvent<HTMLButtonElement>>(undefined, false, true);

/** Абсолютный слой поверх control (маска). */
export const fieldOverlayClassName = styles.controlOverlay;

/**
 * Affix-кнопка внутри prefix/postfix поля.
 *
 * @component
 * @example
 * <TextField postfix={<FieldBaseButton aria-label="Время" icon={<IconClock />} />} />
 */
export function FieldBaseButton({
	className,
	icon,
	children,
	type = 'button',
	rootRef,
	...props
}: FieldBaseButtonProps) {
	return (
		<button
			ref={rootRef}
			type={type}
			className={cn(unstyled.control, focusRing.outline, styles.affixButton, className)}
			{...props}
		>
			{icon ?? children}
		</button>
	);
}

/**
 * Декоративная иконка affix поля.
 *
 * @component
 * @example
 * <TextField prefix={<FieldBaseIcon><IconSearch /></FieldBaseIcon>} />
 */
export function FieldBaseIcon({
	className,
	children,
	rootRef,
	...props
}: FieldBaseIconProps) {
	return (
		<span
			ref={rootRef}
			className={cn(styles.affixIcon, className)}
			{...props}
		>
			{children}
		</span>
	);
}

/**
 * Текстовое поле со статической подписью внутри chrome, prefix/postfix,
 * очисткой и состояниями ошибки.
 * `as` меняет control: `input` (по умолчанию), `textarea`, либо хост `button` / `div`.
 *
 * @component
 * @example
 * <TextField
 *   label="Эл. почта"
 *   type="email"
 *   value={email}
 *   onChange={(e) => setEmail(e.target.value)}
 *   onClear={() => setEmail('')}
 *   width="full"
 * />
 */
export function TextField<T extends TextFieldAs = 'input'>(props: TextFieldProps<T>) {
	const {
		as = 'input',
		label,
		labelPosition,
		variant = 'default',
		size = 'md',
		width = 'full',
		colSpan,
		prefix,
		postfix,
		wrapperClassName,
		rootRef,
		chromeRef,
		wrapperProps,
		className,
		id: providedId,
		placeholder,
		type,
		disabled,
		readOnly,
		error,
		description,
		active,
		highlighted,
		value,
		defaultValue,
		onChange,
		onChangeValue,
		onFocus,
		onBlur,
		onClear,
		clearLabel,
		keepPlaceholder = false,
		controlOverlay,
		style,
		hasValue,
		children,
		inputRef,
		'aria-describedby': ariaDescribedBy,
		'aria-label': ariaLabelProp,
		'aria-labelledby': ariaLabelledByProp,
		...restProps
	} = props as TextFieldRenderProps;
	const {t} = useLocale(localeFallback);
	const theme = useThemeOptional();
	const resolvedLabelPosition = labelPosition ?? theme?.labelPosition ?? 'floating';
	const isTextControl = as === 'input' || as === 'textarea';
	const hasLabel = Boolean(label);
	const id = useFallbackId(providedId);
	const labelId = `${id}-label`;
	const [localInputRef, composedInputRef] = useJoinedRef<HTMLInputElement | HTMLTextAreaElement>(
		isTextControl ? (inputRef as Ref<HTMLInputElement | HTMLTextAreaElement>) : null,
	);
	const isControlled = value !== undefined;
	const {isReadOnly} = getFormControlState({
		disabled,
		readOnly,
	});
	/* Пробел — для `:placeholder-shown` (clear) и маски, когда placeholder не задан. */
	const resolvedPlaceholder = placeholder?.trim() ? placeholder : ' ';
	const {
		hasError,
		errorId,
		descriptionId,
		describedBy,
	} = resolveFieldMessages(id, {
		error,
		description,
	});
	const dataHasValue = hasValue || (isTextControl && isControlled && String(value).length > 0);
	const interactive = !disabled && !isReadOnly;
	/* Пустое состояние input/textarea скрывает крестик через `:placeholder-shown`,
	   для не-input поверхностей — явный `data-has-value`/`hasValue`. */
	const showClear = Boolean(onClear && interactive && (dataHasValue || isTextControl));
	const controlClassName = cn(fieldChrome.controlSurface, className);
	const clearField = () => {
		if (isTextControl && !isControlled && localInputRef.current) {
			localInputRef.current.value = '';
		}
		onClear?.();
	};
	const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		onChange?.(event as ChangeEvent<HTMLInputElement>);
		onChangeValue?.(event.currentTarget.value);
	};
	const keepChromeEvent = (event: MouseEvent<HTMLDivElement>) => {
		if (event.target !== event.currentTarget) return;
		event.stopPropagation();
	};
	const focusControl = (event: MouseEvent<HTMLDivElement>) => {
		if (event.target !== event.currentTarget) return;
		const control = event.currentTarget.querySelector<HTMLElement>('[data-field-control]');
		if (!control || control.hasAttribute('disabled')) return;
		control.focus();
		control.click();
	};
	const handleClearClick = uEv<MouseEvent<HTMLButtonElement>>(clearField, true);
	const shouldUseLabelId = as === 'div'
		&& restProps.role !== undefined
		&& hasLabel
		&& ariaLabelProp === undefined
		&& ariaLabelledByProp === undefined;
	const commonControlProps = {
		id,
		style,
		'aria-invalid': hasError || undefined,
		'aria-describedby': ariaIds(describedBy, ariaDescribedBy),
		'data-keep-placeholder': keepPlaceholder ? '' : undefined,
		'aria-label': ariaLabelProp,
		'aria-labelledby': ariaLabelledByProp ?? (shouldUseLabelId ? labelId : undefined),
		'aria-readonly': isReadOnly || undefined,
		className: controlClassName,
		onFocus,
		onBlur,
		'data-field-control': '',
	};
	const controlProps = {
		...(restProps as ComponentPropsWithRef<'input'>),
		...commonControlProps,
		ref: isTextControl ? composedInputRef : inputRef,
		...(isTextControl ? {
			disabled,
			readOnly: isReadOnly,
			placeholder: resolvedPlaceholder,
			onChange: handleChange,
			...(isControlled ? {value} : {defaultValue}),
			...(as === 'input' ? {type: type ?? 'text'} : {}),
		} : {
			children,
			...(as === 'button' ? {
				disabled,
				type: (type as 'button' | 'submit' | 'reset' | undefined) ?? 'button',
			} : {}),
		}),
	};
	const Control = as;

	return (
		<FieldChrome
			size={size}
			width={width}
			colSpan={colSpan}
			hasLabel={hasLabel}
			label={label}
			labelId={labelId}
			labelHtmlFor={id}
			labelPosition={resolvedLabelPosition}
			variant={variant}
			error={hasError}
			disabled={disabled}
			readOnly={isReadOnly}
			hasValue={dataHasValue}
			active={active}
			highlighted={highlighted}
			wrapperClassName={wrapperClassName}
			wrapperProps={wrapperProps}
			rootRef={rootRef as Ref<HTMLDivElement>}
			chromeRef={chromeRef}
			onChromeMouseDown={keepChromeEvent}
			onChromeClick={focusControl}
			footer={(
				<FieldMessages
					description={description}
					error={error}
					descriptionId={descriptionId}
					errorId={errorId}
				/>
			)}
		>
			{prefix ? (
				<span className={styles.prefix} data-field-affix='prefix'>
					{prefix}
				</span>
			) : null}
			<div className={fieldChrome.controlSlot} data-field-slot=''>
				{hasLabel && resolvedLabelPosition === 'floating' ? (
					<label
						id={labelId}
						className={fieldChrome.label}
						htmlFor={id}
					>
						{label}
					</label>
				) : null}
				<Control {...(controlProps as CombinedControlProps)} />
				{controlOverlay}
			</div>
			{(showClear || postfix) ? (
				<span className={styles.postfix} data-field-affix='postfix'>
					{showClear ? (
						<FieldBaseButton
							className={styles.clearButton}
							aria-label={clearLabel ?? t('common.clear')}
							icon={<IconCross size={12} aria-hidden />}
							onClick={handleClearClick}
							onMouseDown={preventDefaultMouseDown}
						/>
					) : null}
					{postfix}
				</span>
			) : null}
		</FieldChrome>
	);
}
