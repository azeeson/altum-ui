import {type AspectRatioProps} from '../AspectRatio/AspectRatio';
import type {ReactEventHandler} from 'react';

/**
 * Свойства `Media`.
 */
export interface MediaProps extends Omit<AspectRatioProps, 'children' | 'onError'> {
	/** URL изображения или видео */
	src: string;
	alt?: string;
	/** @default 'img' */
	as?: 'img' | 'video';
	/** Poster для video */
	poster?: string;
	/** Вписывание (`object-fit`). @default 'cover' */
	fit?: 'cover' | 'contain';
	rounded?: boolean;
	onError?: ReactEventHandler<HTMLImageElement | HTMLVideoElement>;
}
