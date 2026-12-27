import type {MultiSelectProps} from './MultiSelect.types';
export type {
	MultiSelectOption,
	MultiSelectProps,
} from './MultiSelect.types';

import {useCallback, useRef} from 'react';
import {Select} from '../Select/Select';
import {Chip} from '../Chip/Chip';
import {useControlledState} from '../../hooks/useControlledState';
import {useLocale} from '../../locales/localeContext';
import {getFormControlState} from '../../core/utils/form';
import {cn} from '../../core/utils/cn';
import {getListboxOptionText, resolveSelectedOptions} from '../../core/utils/listboxOptions';
import {useFitCount} from '../../hooks/useFitCount';
import {selectRu as ru_select} from '../../locales/domains/fields';
import selectField from '../../styles/selectField.module.css';
import styles from './MultiSelect.module.css';

const localeFallback = {
	select: ru_select,
};

/** Запас на субпиксели: чип, который визуально влезает, не прячем. */
const FIT_SLACK_PX = 1;

/**
 * Multiple-выбор с chips в триггере: декоратор над `Select`
 * (`selectionMode="multiple"`, chips через `inputProps.children`).
 * `chipLayout="single"` держит одну строку и плашку `+N`;
 * `wrap` переносит чипы и растит поле.
 *
 * @component
 * @example
 * <MultiSelect options={tags} value={selected} onChangeValue={setSelected} label="Метки" />
 */
export const MultiSelect = ({
	options,
	groups,
	value: controlledValue,
	defaultValue,
	onChangeValue,
	onFocus,
	onBlur,
	placeholder,
	loading = false,
	disabled = false,
	readOnly = false,
	label,
	size = 'md',
	width = 'full',
	prefix,
	postfix,
	error,
	description,
	onClear,
	clearLabel,
	className = '',
	id: providedId,
	'aria-label': ariaLabel,
	'aria-labelledby': ariaLabelledBy,
	listAriaLabel,
	noOptionsText,
	filterable = false,
	filterPlaceholder,
	showCheck,
	widthMode,
	chipLayout = 'single',
	...popupProps
}: MultiSelectProps) => {
	const {t} = useLocale(localeFallback);
	const {isInteractive: interactive} = getFormControlState({
		disabled,
		readOnly,
	});
	const [value, setValue] = useControlledState(controlledValue, defaultValue ?? []);
	const selected = resolveSelectedOptions(options, value);
	const commit = (next: string[]) => {
		setValue(next);
		onChangeValue?.(next);
	};
	const handleSelectChange = (next: string | string[]) => {
		commit(Array.isArray(next) ? next : []);
	};
	const handleChipRemove = (optionValue?: string) => {
		if (optionValue !== undefined) {
			commit(value.filter((item) => item !== optionValue));
		}
	};
	const singleLine = chipLayout === 'single';
	const rowRef = useRef<HTMLSpanElement | null>(null);
	const measureRef = useRef<HTMLSpanElement | null>(null);
	const selectionKey = selected.map((option) => (
		`${option.value}\u0000${getListboxOptionText(option)}`
	)).join('\u0001');
	const assignMeasure = useCallback((node: HTMLSpanElement | null) => {
		measureRef.current = node;
		/* Скрытая копия не попадает в Tab и дерево доступности. */
		if (node) node.setAttribute('inert', '');
	}, []);
	const visibleCount = useFitCount({
		enabled: singleLine,
		key: selectionKey,
		count: selected.length,
		rootRef: rowRef,
		measure: () => {
			const row = rowRef.current;
			const wrapper = measureRef.current;
			if (!row || !wrapper) return null;
			const chips = wrapper.querySelectorAll<HTMLElement>('[data-chip-measure]');
			const widths = Array.from(chips, (chip) => chip.getBoundingClientRect().width);
			const gap = Number.parseFloat(getComputedStyle(row).columnGap);
			if (row.clientWidth <= 0 || widths.length === 0 || widths.some((width) => width <= 0)) {
				return null;
			}
			return {
				available: row.clientWidth,
				widths,
				gap: Number.isFinite(gap) ? gap : 0,
				tailWidth: (hidden: number) => {
					const counter = wrapper.querySelector<HTMLElement>('[data-counter-measure]');
					if (!counter) return 0;
					const label = `+${hidden}`;
					if (counter.textContent !== label) counter.textContent = label;
					return counter.getBoundingClientRect().width;
				},
			};
		},
		observeSelector: '[data-chip-measure]',
		minVisible: 1,
		slack: FIT_SLACK_PX,
		watchFonts: true,
	});

	const limit = !singleLine || visibleCount == null ? selected.length : visibleCount;
	const shown = selected.slice(0, limit);
	const hiddenCount = selected.length - shown.length;
	const renderChip = (option: (typeof selected)[number], measured: boolean) => {
		const chipLabel = getListboxOptionText(option);
		return (
			<Chip
				key={option.value}
				
				size='sm'
				className={styles.chip}
				value={option.value}
				data-chip-measure={measured ? '' : undefined}
				removeLabel={t('select.removeItem', {label: chipLabel})}
				disabled={disabled}
				onRemove={interactive || disabled ? handleChipRemove : undefined}
			>
				{chipLabel}
			</Chip>
		);
	};

	return (
		<Select
			{...popupProps}
			options={options}
			groups={groups}
			selectionMode='multiple'
			value={value}
			onChangeValue={handleSelectChange}
			onFocus={onFocus}
			onBlur={onBlur}
			disabled={disabled}
			readOnly={readOnly}
			loading={loading}
			filterable={filterable}
			filterPlaceholder={filterPlaceholder}
			showCheck={showCheck ?? true}
			widthMode={widthMode ?? 'trigger'}
			navigation='highlight'
			noOptionsText={noOptionsText}
			listAriaLabel={listAriaLabel ?? label ?? ariaLabel}
			mobileTitle={popupProps.mobileTitle ?? label ?? ariaLabel}
			onClear={onClear}
			clearLabel={clearLabel}
			label={label}
			size={size}
			width={width}
			prefix={prefix}
			postfix={postfix}
			error={error}
			description={description}
			className={cn(styles.field, className)}
			id={providedId}
			aria-label={ariaLabel}
			aria-labelledby={ariaLabelledBy}
			placeholder={placeholder}
			inputProps={{
				className: cn(selectField.trigger, styles.trigger),
				children: (
					<span className={selectField.triggerText}>
						{selected.length > 0 ? (
							<span
								ref={rowRef}
								className={styles.chipsRow}
								data-chip-layout={chipLayout}
							>
								{shown.map((option) => renderChip(option, false))}
								{hiddenCount > 0 ? (
									<span className={styles.counter}>
										{`+${hiddenCount}`}
									</span>
								) : null}
								{singleLine ? (
									<span
										ref={assignMeasure}
										className={styles.measure}
										aria-hidden
									>
										{selected.map((option) => renderChip(option, true))}
										<span
											className={styles.counter}
											data-counter-measure=''
										/>
									</span>
								) : null}
							</span>
						) : (
							<span className={selectField.placeholder}>
								{placeholder ?? label}
							</span>
						)}
					</span>
				),
			}}
		/>
	);
};
