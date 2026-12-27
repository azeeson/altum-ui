import type {
	ComponentPropsWithoutRef,
	MouseEventHandler,
	ReactNode,
	Ref,
} from 'react';
import {cn} from '../../../core/utils/cn';
import fieldChrome from '../../../styles/fieldChrome.module.css';
import focusRing from '../../../styles/focusRing.module.css';
import gridSpan from '../../../styles/gridSpan.module.css';
import type {GridColSpan} from '../../../types';
import type {ControlSize, FieldWidth} from '../../TextField/TextField.types';
import type {FieldLabelPosition} from '../../../types';

export interface FieldChromeProps {
	size?: ControlSize;
	width?: FieldWidth;
	colSpan?: GridColSpan;
	hasLabel?: boolean;
	label?: ReactNode;
	labelId?: string;
	labelHtmlFor?: string;
	labelPosition?: FieldLabelPosition;
	variant?: 'default' | 'subtle';
	error?: boolean;
	disabled?: boolean;
	readOnly?: boolean;
	hasValue?: boolean;
	active?: boolean;
	highlighted?: boolean;
	wrapperClassName?: string;
	wrapperProps?: Omit<ComponentPropsWithoutRef<'div'>, 'children'>;
	rootRef?: Ref<HTMLDivElement>;
	chromeRef?: Ref<HTMLDivElement>;
	onChromeMouseDown?: MouseEventHandler<HTMLDivElement>;
	onChromeClick?: MouseEventHandler<HTMLDivElement>;
	children: ReactNode;
	footer?: ReactNode;
}

/**
 * Внешняя оболочка и chrome поля: data-состояния, размеры и floating label.
 * Без хуков и логики — только разметка общего рецепта `fieldChrome`.
 */
export function FieldChrome({
	size = 'md',
	width = 'full',
	colSpan,
	hasLabel,
	label,
	labelId,
	labelHtmlFor,
	labelPosition = 'floating',
	variant = 'default',
	error,
	disabled,
	readOnly,
	hasValue,
	active,
	highlighted,
	wrapperClassName,
	wrapperProps,
	rootRef,
	chromeRef,
	onChromeMouseDown,
	onChromeClick,
	children,
	footer,
}: FieldChromeProps) {
	const {
		className: wrapperPropsClassName,
		...wrapperRest
	} = wrapperProps ?? {};

	return (
		<div
			ref={rootRef}
			className={cn(
				fieldChrome.root,
				gridSpan.span,
				wrapperClassName,
				wrapperPropsClassName,
			)}
			{...wrapperRest}
			data-col-span={colSpan && colSpan !== 1 ? colSpan : undefined}
			data-field=''
			data-field-label={hasLabel ? '' : undefined}
			data-label-position={hasLabel && labelPosition !== 'floating' ? labelPosition : undefined}
			data-field-variant={variant !== 'default' ? variant : undefined}
			data-size={size !== 'md' ? size : undefined}
			data-width={width !== 'full' ? width : undefined}
			data-error={error ? '' : undefined}
			data-disabled={disabled ? '' : undefined}
			data-readonly={readOnly ? '' : undefined}
			data-has-value={hasValue ? '' : undefined}
			data-active={active ? '' : undefined}
			data-highlighted={highlighted ? '' : undefined}
		>
			{hasLabel && labelPosition !== 'floating' ? (
				<label
					id={labelId}
					htmlFor={labelHtmlFor}
					className={fieldChrome.label}
					data-field-label-external=''
				>
					{label}
				</label>
			) : null}
			<div className={fieldChrome.body}>
				<div
					ref={chromeRef}
					className={cn(focusRing.outline, fieldChrome.chrome)}
					data-field-chrome=''
					onMouseDown={onChromeMouseDown}
					onClick={onChromeClick}
				>
					{children}
				</div>
				{footer}
			</div>
		</div>
	);
}
