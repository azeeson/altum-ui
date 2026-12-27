import type {
	AvatarSize,
	AvatarProps,
	AvatarGroupProps,
} from './Avatar.types';
export type {
	AvatarSize,
	AvatarStatus,
	AvatarProps,
	AvatarGroupProps,
} from './Avatar.types';

import {
	Children,
	cloneElement,
	isValidElement,
	type CSSProperties,
	type SyntheticEvent,
} from 'react';
import {IconUser} from '../../icons/icons/IconUser';
import {useLocale} from '../../locales/localeContext';
import {avatarRu as ru_avatar} from '../../locales/domains/data';
import styles from './Avatar.module.css';
import {cn} from '../../core/utils/cn';

const localeFallback = {
	avatar: ru_avatar,
};

const markImageBroken = (event: SyntheticEvent<HTMLImageElement>) => {
	event.currentTarget.dataset.broken = 'true';
};

const getInitials = (userName: string) => {
	const trimmedName = userName.trim();
	if (!trimmedName) return '';
	const parts = trimmedName.split(/\s+/);
	if (parts.length >= 2) {
		return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
	}
	return trimmedName.slice(0, 2).toUpperCase();
};

/**
 * Аватар: фото / инициалы / fallback-иконка + status ring.
 *
 * @component
 * @example
 * <Avatar name="Алексей Иванов" size="lg" status="online" />
 */
export function Avatar({
	src,
	name,
	size = 'md',
	status,
	shape = 'circle',
	className,
	icon,
	style,
	rootRef,
	...rest
}: AvatarProps) {
	const {t} = useLocale(localeFallback);
	const isCustomSize = typeof size === 'number';

	return (
		<div
			ref={rootRef}
			aria-label={name}
			aria-description={status ? t(`avatar.status.${status}`) : undefined}
			{...rest}
			className={cn(styles.avatar, className)}
			style={{
				...(isCustomSize ? {['--altum-avatar-size' as string]: `${size}px`} : null),
				...style,
			} as CSSProperties}
			data-status={status}
			data-shape={shape !== 'circle' ? shape : undefined}
			data-size={!isCustomSize && size !== 'md' ? size : undefined}
		>
			{src ? (
				<img
					key={src}
					src={src}
					alt={name || 'Avatar'}
					loading='lazy'
					decoding='async'
					className={styles.photo}
					onError={markImageBroken}
				/>
			) : null}
			<span className={styles.icon}>
				{icon ?? (name ? getInitials(name) : <IconUser aria-hidden />)}
			</span>
		</div>
	);
}

export function AvatarGroup({
	className,
	rootRef,
	max,
	size,
	spacing,
	children,
	style,
	...rest
}: AvatarGroupProps) {
	const items = Children.toArray(children);
	const visible = max != null ? items.slice(0, Math.max(0, max)) : items;
	const rendered = size == null
		? visible
		: visible.map((child) => (
			isValidElement<{size?: AvatarSize}>(child)
				? cloneElement(child, {size: child.props.size ?? size})
				: child
		));

	return (
		<div
			ref={rootRef}
			{...rest}
			className={cn(styles.group, className)}
			style={{
				...(spacing !== undefined ? {['--altum-avatar-group-spacing' as string]: `${spacing}px`} : null),
				...style,
			} as CSSProperties}
		>
			{rendered}
		</div>
	);
}
