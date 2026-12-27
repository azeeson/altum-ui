import type {
	TextProps,
} from './Text.types';
export type {
	TextAs,
	TextProps,
} from './Text.types';

import type {ElementType, Ref} from 'react';
import styles from './Text.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Базовый текстовый примитив с типографическими токенами размера, веса и цвета.
 * По умолчанию рендерит **`span`** (inline). Для блочного текста (заголовок + подсказка
 * друг под другом) передайте `as="p"` или `as="div"` — иначе соседние `Text` склеятся
 * в одну строку без пробела.
 * Семантические цвета (`primary` / `secondary` / …) читают `--altum-color-*`
 * (`text`, `text-secondary`, `muted`, `status-*-fg`), а размеры и веса — `--altum-g-font-*`.
 *
 * @component
 * @example
 * <Text as="p" size="lg" weight="medium">Заголовок секции</Text>
 * <Text as="p" size="sm" color="secondary">Подсказка под заголовком</Text>
 * <Text size="sm" color="secondary" title="Подсказка" id="hint">Подсказка</Text>
 */
export const Text = ({
	color = 'primary',
	size = 'md',
	weight,
	caps = false,
	tabular = false,
	as = 'span',
	className,
	rootRef,
	...rest
}: TextProps) => {
	const Component = as as ElementType;

	return (
		<Component
			ref={rootRef as Ref<HTMLElement>}
			className={cn(styles.text, className)}
			data-color={color !== 'primary' ? color : undefined}
			data-size={size !== 'md' ? size : undefined}
			data-weight={weight}
			data-caps={caps ? '' : undefined}
			data-tabular={tabular ? '' : undefined}
			{...rest}
		/>
	);
};
