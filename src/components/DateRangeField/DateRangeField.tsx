import type {DateRangeFieldProps, DateRangeValue} from './DateRangeField.types';
export type {
	DateRangeValue,
	DateRangeFieldProps,
} from './DateRangeField.types';

import {
	Fragment,
	useMemo,
	useState,
	type ChangeEventHandler,
	type ComponentPropsWithoutRef,
	type ReactNode,
	type Ref,
	type RefCallback,
} from 'react';
import {MaskedField} from '../MaskedField/MaskedField';
import {Calendar} from '../Calendar/Calendar';
import {SegmentedControl} from '../SegmentedControl/SegmentedControl';
import {FieldMessages} from '../internal/FieldMessages/FieldMessages';
import {IconCalendar} from '../../icons/icons/IconCalendar';
import {MaskedPickerField} from '../internal/MaskedPickerField/MaskedPickerField';
import {
	MaskedPopoverField,
	type MaskedPopoverTriggerProps,
} from '../internal/MaskedPopoverField/MaskedPopoverField';
import {
	useMaskedDraft,
	type MaskedDraft,
} from '../internal/MaskedPopoverField/useMaskedDraft';
import styles from './DateRangeField.module.css';
import {cn} from '../../core/utils/cn';
import {ariaIds} from '../../core/utils/bundle';
import {formatDateToDigits, parseDigitsToDate} from '../../core/utils/date';
import {resolveFieldMessages} from '../../core/utils/fieldMessage';
import {useFallbackId} from '../../core/utils/useFallbackId';
import {useLocale} from '../../locales/localeContext';
import {dateRangeFieldRu as ru_dateRangeField} from '../../locales/domains/dates';

const localeFallback = {
	dateRangeField: ru_dateRangeField,
};

const EMPTY_RANGE: DateRangeValue = {};

const formatRangeDigits = (range: DateRangeValue): string => {
	if (!range.start && !range.end) return '';
	if (range.start && !range.end) return formatDateToDigits(range.start);
	if (range.start && range.end) {
		return `${formatDateToDigits(range.start)}${formatDateToDigits(range.end)}`;
	}
	return '';
};

const sameInstant = (a?: Date, b?: Date) => (a?.getTime() ?? null) === (b?.getTime() ?? null);

const RANGE_BOUNDS = ['start', 'end'] as const;
type RangeBound = (typeof RANGE_BOUNDS)[number];

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const sameDay = (a?: Date, b?: Date) => (
	(a?.getFullYear() ?? null) === (b?.getFullYear() ?? null)
	&& (a?.getMonth() ?? null) === (b?.getMonth() ?? null)
	&& (a?.getDate() ?? null) === (b?.getDate() ?? null)
);

function rangePresets(messages: {
	presetToday: string;
	presetWeek: string;
	presetMonth: string;
	presetYear: string;
}) {
	const today = startOfDay(new Date());
	const weekStart = new Date(today);
	weekStart.setDate(today.getDate() - 6);
	const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
	const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
	return [
		{
			value: 'today',
			label: messages.presetToday,
			range: {
				start: today,
				end: today
			},
		},
		{
			value: 'week',
			label: messages.presetWeek,
			range: {
				start: weekStart,
				end: today
			},
		},
		{
			value: 'month',
			label: messages.presetMonth,
			range: {
				start: monthStart,
				end: monthEnd
			},
		},
		{
			value: 'year',
			label: messages.presetYear,
			range: {
				start: new Date(today.getFullYear(), 0, 1),
				end: new Date(today.getFullYear(), 11, 31)
			},
		},
	];
}

type DateRangeHostProps = ComponentPropsWithoutRef<'div'> & {
	'data-layout'?: 'split';
	'data-width'?: 'full';
};

interface SplitRangeInputsProps {
	size: DateRangeFieldProps['size'];
	startLabel: string;
	endLabel: string;
	drafts: Record<RangeBound, MaskedDraft>;
	disabled: boolean;
	readOnly: boolean;
	required?: boolean;
	error?: boolean | ReactNode;
	describedBy?: string;
	highlighted?: boolean;
	inputRef?: Ref<HTMLInputElement>;
	trigger: MaskedPopoverTriggerProps;
	anchorRef?: RefCallback<HTMLElement>;
	onChange?: ChangeEventHandler<HTMLInputElement>;
	onChangeValue: (digits: string, bound: RangeBound) => void;
}

function SplitRangeInputs({
	size,
	startLabel,
	endLabel,
	drafts,
	disabled,
	readOnly,
	required,
	error,
	describedBy,
	highlighted,
	inputRef,
	trigger,
	anchorRef,
	onChange,
	onChangeValue,
}: SplitRangeInputsProps) {
	return (
		<div
			className={styles.splitFields}
			data-size={size !== 'md' ? size : undefined}
			ref={anchorRef}
			popovertarget={trigger.popovertarget}
			popovertargetaction={trigger.popovertargetaction}
			onClick={trigger.onClick}
			onFocusCapture={trigger.onFocusCapture}
		>
			{RANGE_BOUNDS.map((bound, index) => {
				const draft = drafts[bound];
				return (
					<Fragment key={bound}>
						{index > 0 ? <span className={styles.dash} aria-hidden>
							—
						</span> : null}
						<div className={styles.fieldSlot}>
							<MaskedField
								inputRef={bound === 'start' ? inputRef : undefined}
								label={bound === 'start' ? startLabel : endLabel}
								size={size}
								mask='99.99.9999'
								type='text'
								value={draft.digits}
								onChange={onChange}
								onChangeValue={(digits) => onChangeValue(digits, bound)}
								onFocus={draft.startEditing}
								onBlur={draft.finishEditing}
								disabled={disabled}
								readOnly={readOnly}
								required={required}
								error={error}
								aria-describedby={describedBy}
								highlighted={highlighted}
							/>
						</div>
					</Fragment>
				);
			})}
		</div>
	);
}

/** Пустая часть очищает границу, 8 цифр парсятся, недописанная оставляет текущую. */
const boundFromPart = (part: string, current: Date | undefined): Date | undefined => {
	if (part.length === 8) return parseDigitsToDate(part);
	if (part.length === 0) return undefined;
	return current;
};

/**
 * Выбор диапазона дат: маскированное поле + календарь в режиме range.
 * Панель — нативный popover; на узком экране она становится нижней шторкой.
 *
 * @component
 * @example
 * <DateRangeField value={range} onChangeValue={setRange} label="Период отчёта" />
 */
export function DateRangeField({
	value,
	onChange,
	onChangeValue,
	label,
	startLabel,
	endLabel,
	layout = 'single',
	size = 'md',
	width = 'md',
	colSpan,
	className,
	disabled = false,
	readOnly = false,
	required,
	highlighted,
	error,
	description,
	prefix,
	postfix,
	onClear,
	clearLabel,
	rootRef,
	inputRef,
	onClick,
	onFocus,
	onBlur,
	...rest
}: DateRangeFieldProps) {
	const {messages} = useLocale(localeFallback);
	const presets = useMemo(
		() => rangePresets(messages.dateRangeField),
		[messages.dateRangeField],
	);
	const isSplit = layout === 'split';
	const splitId = useFallbackId(rest.id);
	const {
		hasError,
		errorId,
		descriptionId,
		describedBy,
	} = resolveFieldMessages(splitId, {
		error,
		description
	});
	const splitDescribedBy = ariaIds(describedBy, rest['aria-describedby']);
	const interactive = !disabled && !readOnly;
	const startDraft = useMaskedDraft(formatDateToDigits(value.start));
	const endDraft = useMaskedDraft(formatDateToDigits(value.end));
	const [viewDate, setViewDate] = useState(() => value.end ?? value.start ?? new Date());

	const publish = (next: DateRangeValue) => {
		if (sameInstant(next.start, value.start) && sameInstant(next.end, value.end)) return;
		onChangeValue(next);
	};

	const parseRange = (digits: string): DateRangeValue | undefined => {
		const startPart = digits.slice(0, 8);
		const endPart = digits.slice(8, 16);
		if (
			(startPart.length === 8 && !parseDigitsToDate(startPart))
			|| (endPart.length === 8 && !parseDigitsToDate(endPart))
		) return undefined;
		let start = boundFromPart(startPart, value.start);
		let end = boundFromPart(endPart, value.end);
		if (start && end && end < start) [start, end] = [end, start];
		return {
			start,
			end
		};
	};

	const changeSingle = (next: DateRangeValue) => {
		publish(next);
		const startChanged = !sameInstant(next.start, value.start);
		const endChanged = !sameInstant(next.end, value.end);
		const typed = endChanged ? next.end : startChanged ? next.start : undefined;
		if (typed) setViewDate(typed);
	};

	const commitBound = (digits: string, bound: RangeBound) => {
		if (!interactive) return;
		const draft = bound === 'start' ? startDraft : endDraft;
		draft.setDigits(digits);
		if (digits.length !== 0 && digits.length !== 8) return;
		const parsed = digits ? parseDigitsToDate(digits) : undefined;
		if (digits && !parsed) return;
		if (bound === 'start') {
			publish({
				start: parsed,
				end: value.end && parsed && parsed > value.end ? undefined : value.end,
			});
		} else if (value.start && parsed && parsed < value.start) {
			publish({
				start: parsed,
				end: value.start
			});
		} else {
			publish({
				start: value.start,
				end: parsed
			});
		}
		if (parsed) setViewDate(parsed);
	};

	const renderCalendar = (change: (next: DateRangeValue) => void) => {
		return (
			<div className={styles.picker}>
				<SegmentedControl
					size='sm'
					width='full'
					options={presets.map((preset) => ({
						value: preset.value,
						label: preset.label,
					}))}
					value={presets.find((preset) => (
						sameDay(preset.range.start, value.start)
					&& sameDay(preset.range.end, value.end)
					))?.value ?? ''}
					onChangeValue={(next) => {
						const preset = presets.find((item) => item.value === next);
						if (!preset) return;
						change(preset.range);
						setViewDate(preset.range.end ?? preset.range.start ?? new Date());
					}}
				/>
				<Calendar.Provider
					selectionMode='range'
					value={value}
					viewDate={viewDate}
					onViewDateChange={setViewDate}
					onChangeValue={(next) => {
						if (next instanceof Date) return;
						change(next);
						if (next.end) setViewDate(next.end);
						else if (next.start) setViewDate(next.start);
					}}
				>
					<Calendar.Root>
						<Calendar.Header>
							<Calendar.Nav direction='prev' />
							<Calendar.Title />
							<Calendar.Nav direction='next' />
						</Calendar.Header>
						<Calendar.Body />
					</Calendar.Root>
				</Calendar.Provider>
			</div>
		);
	};

	if (!isSplit) {
		return (
			<MaskedPickerField
				value={value}
				onChange={onChange}
				onChangeValue={changeSingle}
				label={label ?? messages.dateRangeField.label}
				size={size}
				width={width}
				colSpan={colSpan}
				disabled={disabled}
				readOnly={readOnly}
				required={required}
				highlighted={highlighted}
				error={error}
				description={description}
				prefix={prefix}
				postfix={postfix}
				clearLabel={clearLabel}
				inputRef={inputRef}
				hostRootRef={rootRef}
				hostProps={{
					...rest,
					'data-width': width === 'full' ? 'full' : undefined,
				} as DateRangeHostProps}
				onClick={onClick}
				onFocus={onFocus}
				onBlur={onBlur}
				onClear={onClear}
				mask='99.99.9999 — 99.99.9999'
				icon={<IconCalendar />}
				iconLabel={messages.dateRangeField.openCalendar}
				align='start'
				hostClassName={cn(styles.root, className)}
				format={formatRangeDigits}
				parse={parseRange}
				emptyValue={EMPTY_RANGE}
				renderPicker={({close, commit}) => renderCalendar((next) => {
					commit(next);
					if (next.start && next.end) close();
				})}
			/>
		);
	}

	return (
		<MaskedPopoverField
			align='start'
			className={cn(styles.root, className)}
			colSpan={colSpan}
			inputRef={inputRef}
			interactive={interactive}
			rootRef={rootRef}
			footer={(
				<FieldMessages
					description={description}
					error={error}
					descriptionId={descriptionId}
					errorId={errorId}
				/>
			)}
			rootProps={{
				...({
					'data-layout': 'split',
					'data-width': width === 'full' ? 'full' : undefined
				} as DateRangeHostProps),
				...rest,
				onClick,
				onFocus,
				onBlur,
			}}
			trigger={(trigger, anchorRef) => (
				<SplitRangeInputs
					size={size}
					startLabel={startLabel ?? messages.dateRangeField.start}
					endLabel={endLabel ?? messages.dateRangeField.end}
					drafts={{
						start: startDraft,
						end: endDraft
					}}
					disabled={disabled}
					readOnly={readOnly}
					required={required}
					error={hasError}
					describedBy={splitDescribedBy}
					highlighted={highlighted}
					inputRef={inputRef}
					trigger={trigger}
					anchorRef={anchorRef}
					onChange={onChange}
					onChangeValue={commitBound}
				/>
			)}
		>
			{({close}) => renderCalendar((next) => {
				startDraft.setDigits(formatDateToDigits(next.start));
				endDraft.setDigits(formatDateToDigits(next.end));
				publish(next);
				if (next.start && next.end) close();
			})}
		</MaskedPopoverField>
	);
}
