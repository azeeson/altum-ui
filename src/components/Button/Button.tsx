import type {
	ButtonProps,
} from './Button.types';
import type {ElementType, Ref} from 'react';
export type {
	ButtonVariant,
	ButtonAs,
	ButtonProps,
} from './Button.types';

import variants from '../../styles/buttonVariants.module.css';
import textLink from '../../styles/textLink.module.css';
import styles from './Button.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Кнопка действия с вариантами оформления и loading-состоянием.
 * Корень — нативный `button` или `a`.
 *
 * @component
 * @example
 * <Button variant="danger" loading={saving} onClick={handleDelete}>
 *   Удалить
 * </Button>
 */
export const Button = ({
	as = 'button',
	rootRef,
	variant = 'primary',
	size = 'md',
	active,
	disabled,
	loading = false,
	fullWidth,
	className,
	prefix,
	postfix,
	children,
	type = 'button',
	href,
	target,
	rel,
	download,
	...rest
}: ButtonProps) => {
	const isDisabled = Boolean(disabled || loading);
	const isAnchor = as === 'a';
	const isButton = as === 'button';
	const Tag = as as ElementType;
	const content = (
		<>
			{!loading && prefix}
			{children}
			{postfix}
		</>
	);

	return (
		<Tag
			ref={rootRef as Ref<HTMLElement>}
			className={cn(
				styles.btn,
				variants.primary,
				variant === 'link' && textLink.link,
				className,
			)}
			data-variant={variant !== 'primary' ? variant : undefined}
			data-size={size !== 'md' ? size : undefined}
			data-disabled={disabled && !loading ? '' : undefined}
			data-full-width={fullWidth ? '' : undefined}
			data-loading={loading ? '' : undefined}
			{...rest}
			{...(isAnchor || isButton
				? {
					href,
					target,
					rel,
					download,
				}
				: null)}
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
			aria-pressed={active}
			aria-busy={loading || undefined}
		>
			{content}
		</Tag>
	);
};
