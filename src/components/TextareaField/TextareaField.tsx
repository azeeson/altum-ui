import type {TextareaFieldProps} from './TextareaField.types';
export type {TextareaFieldProps} from './TextareaField.types';

import type {CSSProperties} from 'react';

import {TextField} from '../TextField/TextField';
import styles from './TextareaField.module.css';
import {cn} from '../../core/utils/cn';
import {toCssSize} from '../../core/utils/cssSize';

/**
 * Многострочное поле с авто-ростом по контенту (`field-sizing: content`) и chrome TextField.
 *
 * @component
 * @example
 * <TextareaField label="Комментарий" value={note} onChange={(e) => setNote(e.target.value)} />
 */
export function TextareaField({
	className,
	wrapperClassName,
	autoResize = false,
	minRows = 1,
	maxHeight,
	rows,
	value,
	onChange,
	onChangeValue,
	onClear,
	style,
	inputRef,
	...props
}: TextareaFieldProps) {
	const maxHeightCss = maxHeight != null ? toCssSize(maxHeight) : undefined;

	return (
		<TextField
			{...props}
			as='textarea'
			inputRef={inputRef}
			value={value}
			rows={autoResize ? minRows : (rows ?? minRows)}
			onChange={onChange}
			onChangeValue={onChangeValue}
			onClear={onClear}
			style={maxHeightCss === undefined ? style : ({
				'--local-textarea-max-height': maxHeightCss,
				...style,
			} as CSSProperties)}
			className={className}
			wrapperClassName={cn(styles.root, wrapperClassName)}
			data-autoresize={autoResize ? '' : undefined}
		/>
	);
}
