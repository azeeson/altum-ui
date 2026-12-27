import type {PasswordFieldProps, PasswordStrength} from './PasswordField.types';
export type {PasswordStrength, PasswordFieldProps} from './PasswordField.types';

import {useState, type ChangeEvent} from 'react';
import {useControlledState} from '../../hooks/useControlledState';
import {ariaIds} from '../../core/utils/bundle';
import {resolveFieldMessages} from '../../core/utils/fieldMessage';
import {TextField, FieldBaseButton} from '../TextField/TextField';
import {IconPreview} from '../../icons/icons/IconPreview';
import {IconPreviewOff} from '../../icons/icons/IconPreviewOff';
import {FormMessage} from '../FormMessage/FormMessage';
import fieldMessage from '../../styles/fieldMessage.module.css';
import styles from './PasswordField.module.css';
import {cn} from '../../core/utils/cn';
import {useLocale} from '../../locales/localeContext';
import {useFallbackId} from '../../core/utils/useFallbackId';
import {passwordRu as ru_password} from '../../locales/domains/forms';

const localeFallback = {
	password: ru_password,
};

const STRENGTH_NOW = {
	weak: 1,
	fair: 2,
	good: 3,
	strong: 4,
} as const;

/**
 * Оценивает сложность пароля по длине и разнообразию символов.
 * @param password - Строка пароля.
 * @returns Уровень `PasswordStrength`.
 */
export function getPasswordStrength(password: string): PasswordStrength {
	if (!password) return 'empty';

	let score = 0;
	if (password.length >= 8) score += 1;
	if (password.length >= 12) score += 1;
	if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
	if (/\d/.test(password)) score += 1;
	if (/[^A-Za-z0-9]/.test(password)) score += 1;

	if (score <= 1) return 'weak';
	if (score === 2) return 'fair';
	if (score === 3) return 'good';
	return 'strong';
}

/**
 * Поле пароля на базе TextField: показать/скрыть и опциональный strength-meter.
 *
 * @component
 * @example
 * <PasswordField label="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} showStrength />
 */
export function PasswordField({
	defaultVisible = false,
	visible: controlledVisible,
	onVisibleChange,
	showPasswordLabel,
	hidePasswordLabel,
	showStrength = false,
	strengthLabels,
	value,
	defaultValue,
	onChange,
	onChangeValue,
	onClear,
	description,
	'aria-describedby': ariaDescribedBy,
	id: providedId,
	inputRef,
	...props
}: PasswordFieldProps) {
	const {t} = useLocale(localeFallback);
	const id = useFallbackId(providedId);
	const strengthId = `${id}-strength`;
	const [visible, setVisible] = useControlledState(controlledVisible, defaultVisible);
	const [uncontrolledPassword, setUncontrolledPassword] = useState(String(defaultValue ?? ''));
	const password = value === undefined ? uncontrolledPassword : String(value);
	const strength = showStrength ? getPasswordStrength(password) : 'empty';
	const {hasError, descriptionId} = resolveFieldMessages(id, {
		error: props.error,
		description,
	});
	const labels = showStrength ? {
		weak: t('password.strength.weak'),
		fair: t('password.strength.fair'),
		good: t('password.strength.good'),
		strong: t('password.strength.strong'),
		...strengthLabels,
	} : null;

	const toggleVisible = () => {
		const next = !visible;
		setVisible(next);
		onVisibleChange?.(next);
	};
	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		onChange?.(event);
		if (showStrength && value === undefined) setUncontrolledPassword(event.target.value);
	};
	const handleClear = () => {
		if (value === undefined) setUncontrolledPassword('');
		onClear?.();
	};

	const strengthMeter = showStrength && strength !== 'empty' ? (
		<div
			id={strengthId}
			className={cn(fieldMessage.message, styles.strength)}
			data-strength={strength}
			role='meter'
			aria-valuemin={1}
			aria-valuemax={4}
			aria-valuenow={STRENGTH_NOW[strength]}
			aria-label={labels?.[strength]}
		>
			<div className={styles.strengthTrack} aria-hidden>
				{Array.from({length: 4}, (_, i) => (
					<span key={i} className={styles.strengthSeg} />
				))}
			</div>
			<span className={styles.strengthLabel}>
				{labels?.[strength]}
			</span>
		</div>
	) : null;
	const describedBy = strengthMeter
		? ariaIds(ariaDescribedBy, descriptionId, strengthId)
		: ariaDescribedBy;

	return (
		<TextField
			inputRef={inputRef}
			id={id}
			{...props}
			type={visible ? 'text' : 'password'}
			value={value}
			defaultValue={defaultValue}
			autoComplete={props.autoComplete ?? 'current-password'}
			aria-describedby={describedBy}
			description={strengthMeter ? (
				<>
					{(!hasError && descriptionId != null) || (description != null && typeof description !== 'string') ? (
						<FormMessage id={descriptionId}>
							{description}
						</FormMessage>
					) : null}
					{strengthMeter}
				</>
			) : description}
			onChange={handleChange}
			onChangeValue={onChangeValue}
			onClear={onClear ? handleClear : undefined}
			postfix={(
				<FieldBaseButton
					aria-label={visible
						? hidePasswordLabel ?? t('password.hide')
						: showPasswordLabel ?? t('password.reveal')}
					aria-pressed={visible}
					onClick={toggleVisible}
					icon={visible ? <IconPreviewOff /> : <IconPreview />}
				/>
			)}
		/>
	);
}
