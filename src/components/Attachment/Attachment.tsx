import type {AttachmentProps} from './Attachment.types';
export type {
	AttachmentSize,
	AttachmentStatus,
	AttachmentVariant,
	AttachmentProps,
} from './Attachment.types';

import {Spinner} from '../Spinner/Spinner';
import {Item} from '../Item/Item';
import styles from './Attachment.module.css';
import utilities from '../../styles/utilities.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Карточка файла: `Item` + статус загрузки (`idle` / `uploading` / `error` / `done`).
 * Вариант `preview` — квадратное изображение с подписью и действиями поверх фото.
 *
 * @component
 * @example
 * <Attachment
 *   size="sm"
 *   status="uploading"
 *   media={<IconDocument />}
 *   title="report.pdf"
 * />
 * @example
 * <Attachment
 *   variant="preview"
 *   media={<img src="/photo.jpg" alt="" />}
 *   title="photo.jpg"
 *   description="1,2 МБ"
 *   actions={<ButtonIcon aria-label="Удалить" icon={<IconCross />} />}
 * />
 */
export function Attachment({
	size = 'md',
	variant = 'file',
	status = 'idle',
	media,
	className,
	rootRef,
	...rest
}: AttachmentProps) {
	const isUploading = status === 'uploading';
	const isPreview = variant === 'preview';

	return (
		<Item
			rootRef={rootRef}
			{...rest}
			size={size === 'xs' ? 'sm' : size}
			variant='outlined'
			mediaVariant={isPreview ? 'image' : undefined}
			mediaClassName={styles.media}
			bodyClassName={isPreview ? styles.body : undefined}
			titleClassName={styles.title}
			descriptionClassName={styles.description}
			actionsClassName={isPreview ? styles.actions : undefined}
			media={isUploading && media != null ? (
				<>
					{media}
					<span className={cn(utilities.fCenter, styles.uploadOverlay)} aria-hidden>
						<Spinner size={16} aria-hidden />
					</span>
				</>
			) : media}
			className={cn(styles.attachment, className)}
			data-variant={isPreview ? 'preview' : undefined}
			data-status={status}
			data-size={size !== 'md' ? size : undefined}
			aria-busy={isUploading || undefined}
			aria-invalid={status === 'error' || undefined}
		/>
	);
}
