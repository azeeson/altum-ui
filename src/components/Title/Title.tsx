import type {
	TitleProps,
} from './Title.types';
export type {
	TitleProps,
} from './Title.types';

import styles from './Title.module.css';
import {cn} from '../../core/utils/cn';
import type {ElementType} from 'react';

/**
 * Заголовок страницы или секции с семантическим уровнем h1–h4.
 * Цвет — `--altum-color-type`.
 *
 * @component
 * @example
 * <Title level={1} id="page-heading">Настройки аккаунта</Title>
 */
export const Title = ({
	level = 2,
	weight = 'medium',
	className,
	rootRef,
	...rest
}: TitleProps) => {
	const Component = `h${level}` as ElementType;

	return (
		<Component
			ref={rootRef}
			className={cn(styles.title, className)}
			data-level={level !== 2 ? level : undefined}
			data-weight={weight !== 'medium' ? weight : undefined}
			{...rest}
		/>
	);
};
