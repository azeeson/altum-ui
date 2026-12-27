import type {
	ButtonProps,
} from './Button.types';
export type {
	ButtonTone,
	ButtonAppearance,
	ButtonAs,
	ButtonProps,
} from './Button.types';

import type {ElementType, Ref} from 'react';
import surface from '../../styles/surfaceRecipe.module.css';
import focusRing from '../../styles/focusRing.module.css';
import styles from './Button.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Кнопка действия с ортогональной парой `tone × appearance` и loading-состоянием.
 * Корень — нативный `button` или `a`.
 *
 * @component
 * @example
 * <Button tone="danger" loading={saving} onClick={handleDelete}>
 *   Удалить
 * </Button>
 */
export const Button = <IconOnly extends boolean = false>({
	as = 'button',
	rootRef,
	tone = 'brand',
	appearance = 'solid',
	size = 'md',
	active,
	disabled,
	loading = false,
	fullWidth,
	iconOnly,
	shape,
	bleed = 'none',
	className,
	prefix,
	postfix,
	children,
	type = 'button',
	...rest
}: ButtonProps<IconOnly>) => {
	const isDisabled = Boolean(disabled || loading);
	const isAnchor = as === 'a';
	const isButton = as === 'button';
	const Tag = as as ElementType;
	const content = (
		<>
			{!loading && prefix}
			{!(iconOnly && loading) && children}
			{!(iconOnly && loading) && postfix}
		</>
	);

	return (
		<Tag
			ref={rootRef as Ref<HTMLElement>}
			className={cn(
				styles.btn,
				surface.surface,
				focusRing.outerDouble,
				className,
			)}
			data-tone={tone}
			data-appearance={appearance}
			data-size={size !== 'md' ? size : undefined}
			data-disabled={disabled && !loading ? '' : undefined}
			data-full-width={fullWidth ? '' : undefined}
			data-icon-only={iconOnly ? '' : undefined}
			data-shape={shape && shape !== 'default' ? shape : undefined}
			data-bleed={bleed !== 'none' ? bleed : undefined}
			data-loading={loading ? '' : undefined}
			{...rest}
			{...(isAnchor && isDisabled
				? {
					'aria-disabled': true,
					tabIndex: -1,
				}
				: null)}
			{...(isButton
				? {
					type,
					disabled: isDisabled,
				}
				: null)}
			aria-pressed={active ?? rest['aria-pressed']}
			aria-busy={loading || undefined}
		>
			{content}
		</Tag>
	);
};
