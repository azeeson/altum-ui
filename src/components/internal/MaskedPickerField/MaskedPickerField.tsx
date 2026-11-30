import type {ReactNode} from 'react';
import {MaskedField, type MaskedFieldProps} from '../../MaskedField/MaskedField';
import {FieldBaseIcon} from '../../TextField/TextField';
import {commitMaskedValue} from '../../../core/utils/commitMaskedValue';
import type {AnchorAlign} from '../../../types';
import {
	MaskedPopoverField,
	type MaskedPopoverPanelProps,
	type MaskedPopoverTriggerProps,
} from '../MaskedPopoverField/MaskedPopoverField';
import {useMaskedDraft} from '../MaskedPopoverField/useMaskedDraft';

interface MaskedPickerRenderProps<T> extends MaskedPopoverPanelProps {
	value: T;
	commit: (value: T) => void;
}

interface MaskedPickerFieldProps<T> extends Omit<MaskedFieldProps, 'mask' | 'value' | 'onChange'> {
	value: T;
	onChange: (value: T) => void;
	mask: string;
	icon: ReactNode;
	align: AnchorAlign;
	hostClassName: string;
	format: (value: T) => string;
	parse: (digits: string) => T | undefined;
	emptyValue: T;
	trackOpen?: boolean;
	renderPicker: (props: MaskedPickerRenderProps<T>) => ReactNode;
}

export function MaskedPickerField<T>({
	value,
	onChange,
	mask,
	icon,
	align,
	hostClassName,
	format,
	parse,
	emptyValue,
	trackOpen,
	renderPicker,
	disabled = false,
	readOnly = false,
	prefix,
	inputRef,
	onClick,
	onFocus,
	onBlur,
	onClear,
	...props
}: MaskedPickerFieldProps<T>) {
	const committed = format(value);
	const draft = useMaskedDraft(committed);
	const interactive = !disabled && !readOnly;
	const commit = (next: T) => {
		draft.setDigits(format(next));
		onChange(next);
	};
	const field = (trigger: MaskedPopoverTriggerProps) => (
		<MaskedField
			{...props}
			inputRef={trigger.inputRef}
			mask={mask}
			value={draft.digits}
			disabled={disabled}
			readOnly={readOnly}
			prefix={prefix ?? (
				<FieldBaseIcon>
					{icon}
				</FieldBaseIcon>
			)}
			popovertarget={trigger.popovertarget}
			popovertargetaction={trigger.popovertargetaction}
			onClick={trigger.onClick}
			onFocus={(event) => {
				draft.startEditing();
				trigger.onFocus(event);
			}}
			onBlur={(event) => {
				draft.finishEditing();
				onBlur?.(event);
			}}
			onChange={(next) => {
				if (!interactive) return;
				draft.setDigits(next);
				commitMaskedValue(next, parse, (parsed) => {
					onChange(parsed === undefined ? emptyValue : parsed);
				});
			}}
			onClear={onClear}
		/>
	);

	return (
		<MaskedPopoverField
			align={align}
			className={hostClassName}
			inputRef={inputRef}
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
