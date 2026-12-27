import {type ChangeEventHandler, type ComponentPropsWithoutRef, type ReactNode, type Ref} from 'react';
import {MaskedField, type MaskedFieldProps} from '../../MaskedField/MaskedField';
import {FieldBaseButton} from '../../TextField/TextField';
import {commitMaskedValue} from '../../../core/utils/commitMaskedValue';
import {cn} from '../../../core/utils/cn';
import type {AnchorAlign} from '../../../types';
import {
	MaskedPopoverField,
	type MaskedPopoverPanelProps,
	type MaskedPopoverTriggerProps,
} from '../MaskedPopoverField/MaskedPopoverField';
import {useRejectedMaskedDraft} from '../MaskedPopoverField/useMaskedDraft';
import styles from './MaskedPickerField.module.css';

const defaultOnClear = () => undefined;

interface MaskedPickerRenderProps<T> extends MaskedPopoverPanelProps {
	value: T;
	commit: (value: T) => void;
}

interface MaskedPickerFieldProps<T> extends Omit<MaskedFieldProps, 'mask' | 'value' | 'onChange' | 'onChangeValue'> {
	value: T;
	onChange?: ChangeEventHandler<HTMLInputElement>;
	onChangeValue: (value: T) => void;
	mask: string;
	icon: ReactNode;
	iconLabel?: string;
	align: AnchorAlign;
	hostClassName?: string;
	format: (value: T) => string;
	parse: (digits: string) => T | undefined;
	emptyValue: T;
	hostRootRef?: Ref<HTMLDivElement>;
	hostProps?: ComponentPropsWithoutRef<'div'>;
	trackOpen?: boolean;
	/**
	 * Текст ошибки, если введён полный набор цифр маски, но `parse` его не принял.
	 * Такой ввод остаётся в поле. Без пропа он сбрасывается к последнему значению.
	 */
	rejectedError?: string;
	renderPicker: (props: MaskedPickerRenderProps<T>) => ReactNode;
}

export function MaskedPickerField<T>({
	value,
	onChange,
	onChangeValue,
	mask,
	icon,
	align,
	hostClassName,
	format,
	parse,
	emptyValue,
	hostRootRef,
	hostProps,
	trackOpen,
	renderPicker,
	rejectedError,
	error,
	disabled = false,
	readOnly = false,
	prefix,
	postfix,
	iconLabel,
	inputRef,
	rootRef,
	onClick,
	onFocus,
	onBlur,
	onClear,
	colSpan,
	...props
}: MaskedPickerFieldProps<T>) {
	const committed = format(value);
	const draft = useRejectedMaskedDraft(committed);
	const rejectedDigits = draft.rejectedDigits;
	const interactive = !disabled && !readOnly;
	const resolvedError = typeof error === 'string'
		? error
		: rejectedDigits
			? (rejectedError ?? error)
			: error;
	const slots = mask.split('9').length - 1;
	const commit = (next: T) => {
		draft.clearRejected();
		draft.setDigits(format(next));
		onChangeValue(next);
	};
	const field = (trigger: MaskedPopoverTriggerProps) => (
		<MaskedField
			{...props}
			error={resolvedError}
			inputRef={trigger.inputRef}
			rootRef={trigger.rootRef}
			chromeRef={trigger.anchorRef}
			mask={mask}
			value={rejectedDigits ?? draft.digits}
			disabled={disabled}
			readOnly={readOnly}
			prefix={prefix ?? (
				undefined
			)}
			postfix={postfix ?? (
				<FieldBaseButton
					aria-label={iconLabel}
					icon={icon}
					onClick={trigger.onClick}
				/>
			)}
			popovertarget={trigger.popovertarget}
			popovertargetaction={trigger.popovertargetaction}
			onClick={trigger.onClick}
			onFocus={(event) => {
				draft.startEditing();
				trigger.onFocus(event);
			}}
			onBlur={(event) => {
				const node = event.currentTarget;
				const digits = node instanceof HTMLInputElement
					? node.value.replace(/\D/g, '')
					: rejectedDigits ?? '';
				const outOfRange = interactive
					&& !!rejectedError
					&& digits.length === slots
					&& parse(digits) === undefined;
				if (outOfRange) {
					draft.reject(digits);
				} else if (rejectedDigits) {
					draft.clearRejected();
				}
				draft.finishEditing();
				onBlur?.(event);
			}}
			onChange={onChange}
			onChangeValue={(next) => {
				if (!interactive) return;
				draft.clearRejected();
				draft.setDigits(next);
				commitMaskedValue(next, parse, (parsed) => {
					onChangeValue(parsed === undefined ? emptyValue : parsed);
				});
			}}
			onClear={onClear ?? defaultOnClear}
		/>
	);

	return (
		<MaskedPopoverField
			align={align}
			className={cn(styles.host, hostClassName)}
			colSpan={colSpan}
			inputRef={inputRef}
			fieldRootRef={rootRef}
			rootRef={hostRootRef}
			rootProps={hostProps}
			interactive={interactive}
			onTriggerClick={onClick}
			onTriggerFocus={onFocus}
			trackOpen={trackOpen}
			trigger={field}
		>
			{({open, close}) => renderPicker({
				value,
				open,
				close,
				commit,
			})}
		</MaskedPopoverField>
	);
}
