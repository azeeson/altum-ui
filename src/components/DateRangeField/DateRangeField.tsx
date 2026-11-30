import type {DateRangeFieldProps, DateRangeValue} from './DateRangeField.types';
export type {
	DateRangeValue,
	DateRangeFieldProps,
} from './DateRangeField.types';

import {
	Fragment,
	useState,
	type ComponentPropsWithoutRef,
	type FocusEventHandler,
	type Ref,
	type RefCallback,
} from 'react';
import {MaskedField} from '../MaskedField/MaskedField';
import {Calendar} from '../Calendar/Calendar';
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
import {formatDateToDigits, parseDigitsToDate} from '../../core/utils/date';
import {useLocale} from '../../locales/localeContext';
import {ruSlice as ru_dateRangeField} from '../../locales/slices/dateRangeField.ru';

const localeFallback = {
	dateRangeField: ru_dateRangeField,
};

const formatRangeDigits = (range: DateRangeValue): string => {
	if (!range.start && !range.end) return '';
	if (range.start && !range.end) return formatDateToDigits(range.start);
	if (range.start && range.end) {
		return `${formatDateToDigits(range.start)}${formatDateToDigits(range.end)}`;
	}
	return '';
};

const sameInstant = (a?: Date, b?: Date) => (a?.getTime() ?? null) === (b?.getTime() ?? null);

interface RangeInputStateProps {
	size: DateRangeFieldProps['size'];
	disabled: boolean;
	readOnly: boolean;
}

interface SingleRangeInputProps extends RangeInputStateProps {
	width: DateRangeFieldProps['width'];
	label: string;
	draft: MaskedDraft;
	error?: DateRangeFieldProps['error'];
	description?: DateRangeFieldProps['description'];
	prefix?: DateRangeFieldProps['prefix'];
	postfix?: DateRangeFieldProps['postfix'];
	onClear?: DateRangeFieldProps['onClear'];
	clearLabel?: string;
	inputRef?: Ref<HTMLInputElement>;
	onBlur?: FocusEventHandler<HTMLInputElement>;
	fieldProps: ComponentPropsWithoutRef<'div'>;
	trigger: MaskedPopoverTriggerProps;
	onChange: (digits: string) => void;
}

function SingleRangeInput({
	size,
	width,
	label,
	draft,
	disabled,
	readOnly,
	error,
	description,
	prefix,
	postfix,
	onClear,
	clearLabel,
	inputRef,
	onBlur,
	fieldProps,
	trigger,
	onChange,
}: SingleRangeInputProps) {
	return (
		<MaskedField
			id={trigger.fieldId}
			{...fieldProps}
			inputRef={inputRef}
			label={label}
			size={size}
			width={width}
			mask='99.99.9999 — 99.99.9999'
			type='text'
			value={draft.digits}
			error={error}
			description={description}
			prefix={prefix}
			postfix={postfix}
			onClear={onClear}
			clearLabel={clearLabel}
			disabled={disabled}
			readOnly={readOnly}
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
			onChange={onChange}
		/>
	);
}

const RANGE_BOUNDS = ['start', 'end'] as const;

type RangeBound = (typeof RANGE_BOUNDS)[number];

interface SplitRangeInputsProps extends RangeInputStateProps {
	startLabel: string;
	endLabel: string;
	drafts: Record<RangeBound, MaskedDraft>;
	inputRef?: Ref<HTMLInputElement>;
	trigger: MaskedPopoverTriggerProps;
	anchorRef?: RefCallback<HTMLElement>;
	onChange: (digits: string, bound: RangeBound) => void;
}

function SplitRangeInputs({
	size,
	startLabel,
	endLabel,
	drafts,
	disabled,
	readOnly,
	inputRef,
	trigger,
	anchorRef,
	onChange,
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
						{index > 0 ? (
							<span className={styles.dash} aria-hidden>
								—
							</span>
						) : null}
						<div className={styles.fieldSlot}>
							<MaskedField
								inputRef={bound === 'start' ? inputRef : undefined}
								label={bound === 'start' ? startLabel : endLabel}
								size={size}
								mask='99.99.9999'
								type='text'
								value={draft.digits}
								onChange={(digits) => onChange(digits, bound)}
								onFocus={draft.startEditing}
								onBlur={draft.finishEditing}
								disabled={disabled}
								readOnly={readOnly}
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
 * <DateRangeField value={range} onChange={setRange} label="Период отчёта" />
 */
export function DateRangeField({
	value,
	onChange,
	label,
	startLabel,
	endLabel,
	layout = 'single',
	size = 'md',
	width = 'md',
	className,
	disabled = false,
	readOnly = false,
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
	const isSplit = layout === 'split';
	const interactive = !disabled && !readOnly;
	const startDraft = useMaskedDraft(formatDateToDigits(value.start));
	const endDraft = useMaskedDraft(formatDateToDigits(value.end));
	const singleDraft = useMaskedDraft(formatRangeDigits(value));
	const [viewDate, setViewDate] = useState(() => value.end ?? value.start ?? new Date());

	const publish = (next: DateRangeValue) => {
		if (sameInstant(next.start, value.start) && sameInstant(next.end, value.end)) return;
		onChange(next);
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
				end: value.start,
			});
		} else {
			publish({
				start: value.start,
				end: parsed,
			});
		}
		if (parsed) setViewDate(parsed);
	};

	const commitRange = (digits: string) => {
		if (!interactive) return;
		singleDraft.setDigits(digits);
		const startPart = digits.slice(0, 8);
		const endPart = digits.slice(8, 16);
		let nextStart = boundFromPart(startPart, value.start);
		let nextEnd = boundFromPart(endPart, value.end);
		if (nextStart && nextEnd && nextEnd < nextStart) {
			[nextStart, nextEnd] = [nextEnd, nextStart];
		}
		publish({
			start: nextStart,
			end: nextEnd,
		});
		const typed = endPart.length === 8 ? nextEnd : startPart.length === 8 ? nextStart : undefined;
		if (typed) setViewDate(typed);
	};

	const inputs = (
		trigger: MaskedPopoverTriggerProps,
		anchorRef?: RefCallback<HTMLElement>,
	) => {
		if (isSplit) {
			return (
				<SplitRangeInputs
					size={size}
					startLabel={startLabel ?? messages.dateRangeField.start}
					endLabel={endLabel ?? messages.dateRangeField.end}
					drafts={{
						start: startDraft,
						end: endDraft,
					}}
					disabled={disabled}
					readOnly={readOnly}
					inputRef={inputRef}
					trigger={trigger}
					anchorRef={anchorRef}
					onChange={commitBound}
				/>
			);
		}
		return (
			<SingleRangeInput
				size={size}
				width={width}
				label={label ?? messages.dateRangeField.label}
				draft={singleDraft}
				disabled={disabled}
				readOnly={readOnly}
				error={error}
				description={description}
				prefix={prefix}
				postfix={postfix}
				onClear={onClear}
				clearLabel={clearLabel}
				inputRef={trigger.inputRef}
				onBlur={onBlur}
				fieldProps={rest}
				trigger={trigger}
				onChange={commitRange}
			/>
		);
	};

	return (
		<MaskedPopoverField
			align='start'
			className={cn(styles.root, className)}
			inputRef={inputRef}
			interactive={interactive}
			onTriggerClick={isSplit ? undefined : onClick}
			onTriggerFocus={isSplit ? undefined : onFocus}
			rootRef={rootRef}
			rootProps={{
				...({
					'data-layout': layout !== 'single' ? layout : undefined,
					'data-width': width === 'full' ? 'full' : undefined,
				} as ComponentPropsWithoutRef<'div'>),
				...(isSplit ? {
					...rest,
					onClick,
					onFocus,
					onBlur
				} : {}),
			}}
			trigger={inputs}
		>
			{({close}) => (
				<Calendar.Provider
					selectionMode='range'
					value={value}
					viewDate={viewDate}
					onViewDateChange={setViewDate}
					onChange={(next) => {
						if (next instanceof Date) return;
						singleDraft.setDigits(formatRangeDigits(next));
						startDraft.setDigits(formatDateToDigits(next.start));
						endDraft.setDigits(formatDateToDigits(next.end));
						onChange(next);
						if (next.end) setViewDate(next.end);
						else if (next.start) setViewDate(next.start);
						if (next.start && next.end) close();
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
			)}
		</MaskedPopoverField>
	);
}
