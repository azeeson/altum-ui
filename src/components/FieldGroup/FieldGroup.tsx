import type {FieldGroupProps} from './FieldGroup.types';
export type {FieldGroupProps, FieldGroupWidth} from './FieldGroup.types';

import {cn} from '../../core/utils/cn';
import styles from './FieldGroup.module.css';
import {useThemeOptional} from '../ThemeProvider/themeContext';

/**
 * Общая рамка и заливка ряда: поля и кнопки — прямые дети,
 * стыки разделяет hairline, скругление снимается со стороны касания.
 * `rootRef` ссылается на корневой `<div>`.
 *
 * @component
 * @example
 * <FieldGroup rootRef={groupRef}>
 *   <TextField label="Сумма" />
 *   <Button variant="secondary">OK</Button>
 * </FieldGroup>
 */
export function FieldGroup({
	width = 'auto',
	labelPosition,
	className,
	children,
	style,
	rootRef,
	...rest
}: FieldGroupProps) {
	const theme = useThemeOptional();
	const resolvedLabelPosition = labelPosition ?? theme?.labelPosition ?? 'floating';

	return (
		<div
			{...rest}
			ref={rootRef}
			className={cn(styles.root, className)}
			data-field-group=''
			data-width={width === 'full' ? 'full' : undefined}
			data-label-position={resolvedLabelPosition !== 'floating' ? resolvedLabelPosition : undefined}
			style={style}
		>
			{children}
		</div>
	);
}
