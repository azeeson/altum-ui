import type {Ref} from 'react';
import {Text} from '../Text/Text';
import type {TextAs} from '../Text/Text';
import type {TitleProps} from './Title.types';
export type {
	TitleProps,
	TitleSize,
} from './Title.types';

/**
 * Заголовок страницы или секции с семантическим уровнем h1–h4.
 * 0-CSS прокси над `Text`: `level` → тег, `size` → `data-title-size`, `weight` → `Text`.
 *
 * @component
 * @example
 * <Title level={1} id="page-heading">Настройки аккаунта</Title>
 */
export const Title = ({
	level = 2,
	size,
	weight,
	className,
	rootRef,
	...rest
}: TitleProps) => {
	return (
		<Text
			as={`h${level}` as TextAs}
			className={className}
			rootRef={rootRef as Ref<HTMLElement>}
			weight={weight ?? (level === 4 ? 'medium' : 'semibold')}
			data-title-size={size}
			{...rest}
		/>
	);
};
