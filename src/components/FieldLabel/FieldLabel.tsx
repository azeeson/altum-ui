import type {FieldLabelProps} from './FieldLabel.types';
export type {
	FieldLabelLayout,
	FieldLabelAlign,
	FieldLabelJustify,
	FieldLabelProps,
} from './FieldLabel.types';

import type {CSSProperties, ElementType} from 'react';
import {toCssSize} from '../../core/utils/cssSize';
import {useFallbackId} from '../../core/utils/useFallbackId';
import styles from './FieldLabel.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Обёртка «подпись + контент» для полей формы в vertical и horizontal раскладках.
 *
 * @component
 * @example
 * <FieldLabel label="Эл. почта" htmlFor="email">
 *   <TextField id="email" label="Эл. почта" />
 * </FieldLabel>
 */
export function FieldLabel({
	label,
	children,
	layout = 'vertical',
	size = 'md',
	htmlFor,
	labelWidth,
	align = 'center',
	justify = 'start',
	required = false,
	className,
	style,
	labelClassName,
	contentClassName,
	id: providedId,
	rootRef,
	...rest
}: FieldLabelProps) {
	const uid = useFallbackId(htmlFor ? undefined : providedId);
	const labelledBy = htmlFor ? undefined : uid;
	const Element = (htmlFor ? 'label' : 'span') as ElementType;

	return (
		<div
			{...rest}
			ref={rootRef}
			className={cn(styles.root, className)}
			data-layout={layout !== 'vertical' ? layout : undefined}
			data-size={size !== 'md' ? size : undefined}
			data-align={align !== 'center' ? align : undefined}
			data-justify={justify !== 'start' ? justify : undefined}
			data-fixed={labelWidth !== undefined ? '' : undefined}
			style={labelWidth !== undefined
				? ({
					'--altum-field-label-width': toCssSize(labelWidth),
					...style,
				} as CSSProperties)
				: style}
		>
			<Element
				className={cn(styles.label, labelClassName)}
				{...(htmlFor
					? {htmlFor}
					: {id: labelledBy})}
			>
				{label}
				{required ? (
					<span className={styles.required} aria-hidden>
						*
					</span>
				) : null}
			</Element>
			<div
				className={cn(styles.content, contentClassName)}
				aria-labelledby={labelledBy}
			>
				{children}
			</div>
		</div>
	);
}
