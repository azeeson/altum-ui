import type {
	MediaProps,
} from './Media.types';
export type {
	MediaProps,
} from './Media.types';

import type {ElementType} from 'react';
import {AspectRatio} from '../AspectRatio/AspectRatio';
import styles from './Media.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Медиа-превью с фиксированным `aspect-ratio` (img / video).
 *
 * @component
 * @example
 * <Media src="/cover.jpg" alt="Обложка" ratio={1} />
 */
export const Media = ({
	src,
	alt = '',
	as = 'img',
	poster,
	fit = 'cover',
	rounded = true,
	ratio = 16 / 9,
	className,
	style,
	rootRef,
	onError,
	...rest
}: MediaProps) => {
	const Element = as as ElementType;

	return (
		<AspectRatio
			ratio={ratio}
			rootRef={rootRef}
			className={cn(styles.media, className)}
			style={style}
			data-rounded={rounded ? '' : undefined}
			data-fit={fit !== 'cover' ? fit : undefined}
			{...rest}
		>
			<Element
				src={src}
				className={styles.el}
				onError={onError}
				{...(as === 'video'
					? {
						poster,
						muted: true,
						playsInline: true,
						controls: false,
						'aria-label': alt || undefined,
					}
					: {
						alt,
						loading: 'lazy' as const,
						decoding: 'async' as const,
					})}
			/>
		</AspectRatio>
	);
};
