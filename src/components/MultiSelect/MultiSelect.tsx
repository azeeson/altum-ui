import type {MultiSelectProps} from './MultiSelect.types';
export type {
	MultiSelectOption,
	MultiSelectProps,
} from './MultiSelect.types';

import {useCallback} from 'react';
import {Select} from '../Select/Select';
import {Chip} from '../Chip/Chip';
import {useControlledState} from '../../hooks/useControlledState';
import {useLocale} from '../../locales/localeContext';
import {getFormControlState} from '../../core/utils/form';
import {cn} from '../../core/utils/cn';
import {getListboxOptionText, resolveSelectedOptions} from '../../core/utils/listboxOptions';
import {ruSlice as ru_select} from '../../locales/slices/select.ru';
import selectField from '../../styles/selectField.module.css';
import styles from './MultiSelect.module.css';

const localeFallback = {
	select: ru_select,
};

/**
 * Multiple-выбор с chips в триггере: декоратор над `Select`
 * (`selectionMode="multiple"`, chips через `inputProps.children`).
 * Чип внутри поля компактный: хром остаётся на высоте контрола.
 *
 * @component
 * @example
 * <MultiSelect options={tags} value={selected} onChange={setSelected} label="Метки" />
 */
export const MultiSelect = ({
	options,
	groups,
	value: controlledValue,
	defaultValue,
	onChange,
	placeholder,
	loading = false,
	disabled = false,
	readOnly = false,
	label,
	size = 'md',
	width = 'md',
	prefix,
	postfix,
	error,
	description,
	onClear,
	clearLabel,
	className = '',
	id: providedId,
	'aria-label': ariaLabel,
	listAriaLabel,
	noOptionsText,
	filterable = false,
	filterPlaceholder,
	showCheck,
	widthMode,
	...popupProps
}: MultiSelectProps) => {
	const {t} = useLocale(localeFallback);
	const {isInteractive: interactive} = getFormControlState({
		disabled,
		readOnly,
	});
	const [value, setValue] = useControlledState(controlledValue, defaultValue ?? []);
	const selected = resolveSelectedOptions(options, value);
	const commit = useCallback((next: string[]) => {
		setValue(next);
		onChange?.(next);
	}, [onChange, setValue]);
	const handleSelectChange = useCallback((next: string | string[]) => {
		commit(Array.isArray(next) ? next : []);
	}, [commit]);
	const handleChipRemove = useCallback((optionValue?: string) => {
		if (optionValue !== undefined) {
			commit(value.filter((item) => item !== optionValue));
		}
	}, [commit, value]);

	return (
		<Select
			{...popupProps}
			options={options}
			groups={groups}
			selectionMode='multiple'
			value={value}
			onChange={handleSelectChange}
			disabled={disabled}
			readOnly={readOnly}
			loading={loading}
			filterable={filterable}
			filterPlaceholder={filterPlaceholder}
			showCheck={showCheck ?? false}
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
			placeholder={placeholder}
			inputProps={{
				className: cn(selectField.trigger, styles.trigger),
				children: (
					<span className={selectField.triggerText}>
						{selected.length > 0 ? (
							<span className={styles.chipsRow}>
								{selected.map((option) => {
									const chipLabel = getListboxOptionText(option);
									return (
										<Chip
											key={option.value}
											variant='secondary'
											size='sm'
											className={styles.chip}
											value={option.value}
											removeLabel={t('select.removeItem', {label: chipLabel})}
											onRemove={interactive ? handleChipRemove : undefined}
										>
											{chipLabel}
										</Chip>
									);
								})}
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
