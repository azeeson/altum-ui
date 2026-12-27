import type {CSSProperties, ElementType} from 'react';
import {cn} from '../../core/utils/cn';
import {spacingCss} from '../../core/utils/spacing';
import styles from './Flex.module.css';
import type {FlexItemProps, FlexProps} from './Flex.types';
export type {FlexDirection, FlexItemProps, FlexProps} from './Flex.types';

/**
 * Публичный flex-примитив: направление, перенос, выравнивание и ширина — `data-*`,
 * промежуток — `--altum-flex-gap`.
 *
 * @component
 * @example
 * <Flex gap="sm" align="center" width="auto">
 *   <Badge label="Новый" position="standalone" />
 *   <span>Заказ #1024</span>
 * </Flex>
 */
const FlexRoot = ({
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

/**
 * Ячейка `Flex`: `grow` забирает свободное место, `shrink={false}` запрещает сжатие.
 *
 * @component
 * @example
 * <Flex.Item grow><TextField label="Поиск" width="full" /></Flex.Item>
 */
export const FlexItem = ({
	grow = false,
	shrink = true,
	className,
	as = 'div',
	rootRef,
	...rest
}: FlexItemProps) => {
	const Component = as as ElementType;

	return (
		<Component
			ref={rootRef}
			className={cn(styles.item, className)}
			data-grow={grow ? '' : undefined}
			data-shrink={shrink === false ? 'false' : undefined}
			{...rest}
		/>
	);
};

export const Flex = Object.assign(FlexRoot, {Item: FlexItem});
