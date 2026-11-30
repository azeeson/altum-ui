import type {CSSProperties, ComponentPropsWithoutRef, ElementType, Ref} from 'react';
import {cn} from '../../core/utils/cn';
import {spacingCss} from '../../core/utils/spacing';
import type {FlexAlign, FlexJustify, SpacingValue} from '../../types';
import styles from './Flex.module.css';

export type FlexDirection = 'row' | 'column';

/**
 * Внутренний flex-хост для `Stack` / `Inline` / `Split` / `ControlRow`.
 * Направление, перенос и выравнивание — `data-*`, промежуток — `--altum-flex-gap`.
 *
 * @component
 */
export interface FlexProps extends ComponentPropsWithoutRef<'div'> {
	as?: ElementType;
	direction?: FlexDirection;
	gap?: SpacingValue;
	align?: FlexAlign;
	justify?: FlexJustify;
	wrap?: boolean;
	/** Ширина flex-контейнера. @default 'full' */
	width?: 'auto' | 'full';
	rootRef?: Ref<HTMLElement>
		| Ref<HTMLDivElement>
		| Ref<HTMLSpanElement>
		| Ref<HTMLUListElement>
		| Ref<HTMLOListElement>
		| Ref<HTMLLIElement>;
}

type FlexPresetOptions = Partial<Pick<
	FlexProps,
	'gap' | 'align' | 'justify' | 'wrap' | 'width' | 'role'
>>;

type FlexPresetDefaults = FlexPresetOptions & Pick<FlexProps, 'direction'>;

export const createFlexPreset = <Props extends FlexProps>(
	displayName: string,
	defaults: FlexPresetDefaults,
	overrides: FlexPresetOptions = {},
) => {
	const Component = ({
		rootRef,
		gap = defaults.gap,
		align = defaults.align,
		justify = defaults.justify,
		wrap = defaults.wrap,
		width = defaults.width,
		role,
		...props
	}: Props) => (
		<Flex
			rootRef={rootRef}
			gap={gap}
			align={align}
			justify={justify}
			wrap={wrap}
			width={width}
			role={role ?? defaults.role}
			{...props}
			{...overrides}
			direction={defaults.direction}
		/>
	);

	Component.displayName = displayName;
	return Component;
};

export const Flex = ({
	as,
	direction = 'row',
	gap = 'md',
	align = 'stretch',
	justify = 'start',
	wrap,
	width = 'full',
	className,
	style,
	rootRef,
	...rest
}: FlexProps) => {
	const Component = (as ?? 'div') as ElementType;

	return (
		<Component
			ref={rootRef}
			className={cn(styles.flex, className)}
			data-direction={direction !== 'row' ? direction : undefined}
			data-align={align !== 'stretch' ? align : undefined}
			data-justify={justify !== 'start' ? justify : undefined}
			data-width={width !== 'full' ? width : undefined}
			data-wrap={wrap === false ? 'false' : undefined}
			style={{
				'--altum-flex-gap': spacingCss(gap),
				...style,
			} as CSSProperties}
			{...rest}
		/>
	);
};
