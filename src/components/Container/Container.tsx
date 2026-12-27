import type {ContainerProps} from './Container.types';
export type {
	ContainerSize,
	ContainerProps,
} from './Container.types';

import type {Ref} from 'react';

import styles from './Container.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Контентная колонка: max-width + горизонтальные отступы страницы.
 *
 * @component
 * @example
 * <Container size="lg">{content}</Container>
 */
export function Container({
	size = 'lg',
	padded = true,
	verticalPadding = false,
	as: Comp = 'div',
	className,
	style,
	rootRef,
	...rest
}: ContainerProps) {
	return (
		<Comp
			{...rest}
			ref={rootRef as Ref<HTMLDivElement>}
			className={cn(styles.container, className)}
			data-size={size === 'lg' ? undefined : size}
			data-padded={padded ? undefined : 'false'}
			data-vertical-padding={verticalPadding ? '' : undefined}
			style={style}
		/>
	);
}
