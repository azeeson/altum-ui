import type {Ref} from 'react';
import type {ItemProps} from '../Item/Item.types';

/**
 * Размер (`AttachmentSize`).
 */
export type AttachmentSize = 'md' | 'sm' | 'xs';

/**
 * Статус загрузки (`AttachmentStatus`).
 */
export type AttachmentStatus = 'idle' | 'uploading' | 'error' | 'done';

/**
 * Вариант карточки: строка файла или квадратное превью изображения.
 */
export type AttachmentVariant = 'file' | 'preview';

/**
 * Свойства `Attachment` — `Item` + статус загрузки.
 */
export interface AttachmentProps extends Omit<ItemProps, 'size' | 'variant'> {
	/** Размер карточки вложения. @default 'md' */
	size?: AttachmentSize;
	/**
	 * Внешний вид: строка файла или квадратное превью.
	 * В `preview` иконка не используется — в `media` передайте изображение.
	 * @default 'file'
	 */
	variant?: AttachmentVariant;
	/**
	 * Состояние загрузки / ошибки.
	 * @default 'idle'
	 */
	status?: AttachmentStatus;
	/** DOM-узел корня (`Item`). */
	rootRef?: Ref<HTMLDivElement>;
}
