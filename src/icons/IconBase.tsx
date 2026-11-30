import {type FC, type ReactNode, type SVGProps} from 'react';

export interface IconProps extends SVGProps<SVGSVGElement> {
	/** Размер в px или любая CSS-единица. */
	size?: number | string;
	/** Цвет заливки (`currentColor` по умолчанию). */
	color?: string;
}

export interface IconBaseProps extends Omit<IconProps, 'd'> {
	/** SVG path `d` — один или несколько. */
	d?: string | readonly string[];
	children?: ReactNode;
}

const DEFAULT_VIEW_BOX = '0 0 92 92';

/**
 * Единый SVG-шаблон иконок. Path-данные передаются через `d`.
 * @component
 * @example
 * <IconBase d='M46 0L92 92H0z' size={20} />
 */
export const IconBase: FC<IconBaseProps> = ({
	d,
	size = 24,
	color = 'currentColor',
	viewBox = DEFAULT_VIEW_BOX,
	children,
	...props
}) => (
	<svg
		width={size}
		height={size}
		fill={color}
		viewBox={viewBox}
		{...props}
	>
		{typeof d === 'string' ? (
			<path d={d} />
		) : d?.map((pathD, index) => (
			<path key={index} d={pathD} />
		))}
		{children}
	</svg>
);
