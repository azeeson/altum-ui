import type {
	SwitchProps,
} from './Switch.types';
export type {
	SwitchProps,
} from './Switch.types';

import styles from './Switch.module.css';
import focusRing from '../../styles/focusRing.module.css';
import {ToggleControlBase} from '../../base/ToggleControlBase';
import {cn} from '../../core/utils/cn';

/**
 * Переключатель: `size`, `error`, `labelSide`.
 *
 * @component
 * @example
 * <Switch label="Уведомления" labelSide="start" size="sm" checked={on} onChangeValue={setOn} />
 */
export const Switch = ({
	label,
	checked,
	onChange,
	onChangeValue,
	className,
	disabled,
	readOnly,
	size = 'md',
	error,
	labelSide = 'end',
	rootRef,
	inputRef,
	...props
}: SwitchProps) => {
	return (
		<ToggleControlBase
			rootRef={rootRef}
			inputRef={inputRef}
			type='checkbox'
			role='switch'
			size={size}
			error={error}
			labelSide={labelSide}
			readOnly={readOnly}
			disabled={disabled}
			checked={checked}
			className={cn(styles.root, className)}
			inputClassName={styles.input}
			boxClassName={cn(focusRing.outline, styles.switchTrack)}
			label={label}
			{...props}
			aria-checked={checked}
			onChange={onChange}
			onChangeValue={onChangeValue}
		/>
	);
};
