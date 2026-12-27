import type {ItemProps} from './Item.types';
export type {
	ItemSize,
	ItemMediaVariant,
	ItemTone,
	ItemAppearance,
	ItemProps,
} from './Item.types';

import type {ElementType, Ref} from 'react';
import mediaItem from '../../styles/MediaItem.module.css';
import surface from '../../styles/surfaceRecipe.module.css';
import styles from './Item.module.css';
import unstyled from '../../styles/unstyledControl.module.css';
import focusRing from '../../styles/focusRing.module.css';
import {cn} from '../../core/utils/cn';
import {implicitAs} from '../../core/utils/implicitAs';

/**
 * Строка списка: media, title, description, actions.
 * Поверхность — ортогональная пара `tone × appearance` из `surfaceRecipe`.
 *
 * @component
 * @example
 * <Item
 *   size="sm"
 *   interactive
 *   onClick={() => {}}
 *   media="📁"
 *   title="Документы"
 * />
 */
export function Item({
	size = 'md',
	tone = 'neutral',
	appearance = 'ghost',
	interactive = false,
	wrap = false,
	divider = false,
	bleed = 'none',
	as,
	media,
	mediaVariant = 'icon',
	mediaClassName,
	title,
	titleClassName,
	description,
	descriptionClassName,
	bodyClassName,
	actions,
	actionsClassName,
	className,
	onClick,
	role,
	rootRef,
	...rest
}: ItemProps) {
	const resolvedAs = interactive ? implicitAs(as, onClick, role) : (as ?? 'div');
	const Tag = resolvedAs as ElementType;
	const isButton = resolvedAs === 'button';

	return (
		<Tag
			ref={rootRef as Ref<HTMLElement>}
			className={cn(
				isButton && unstyled.control,
				surface.surface,
				focusRing.outerDouble,
				styles.item,
				wrap && mediaItem.wrap,
				className,
			)}
			{...(isButton ? {type: 'button' as const} : null)}
			data-tone={tone}
			data-appearance={appearance}
			data-size={size !== 'md' ? size : undefined}
			data-bleed={bleed !== 'none' ? bleed : undefined}
			data-divider={divider ? '' : undefined}
			data-interactive={interactive ? '' : undefined}
			onClick={interactive ? onClick : undefined}
			role={role}
			{...rest}
		>
			<div className={mediaItem.row}>
				{media != null ? (
					<div
						className={cn(mediaItem.media, styles.media, mediaClassName)}
						data-media-variant={mediaVariant}
					>
						{media}
					</div>
				) : null}
				{title != null || description != null ? (
					<div className={cn(mediaItem.content, bodyClassName)}>
						{title != null ? (
							<div className={cn(mediaItem.title, styles.title, titleClassName)}>
								{title}
							</div>
						) : null}
						{description != null ? (
							<div className={cn(mediaItem.description, styles.description, descriptionClassName)}>
								{description}
							</div>
						) : null}
					</div>
				) : null}
				{actions != null ? (
					<div className={cn(mediaItem.actions, actionsClassName)}>
						{actions}
					</div>
				) : null}
			</div>
		</Tag>
	);
}
