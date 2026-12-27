import type {AttachmentProps} from './Attachment.types';
export type {
	AttachmentSize,
	AttachmentStatus,
	AttachmentVariant,
	AttachmentProps,
} from './Attachment.types';

import {Item} from '../Item/Item';
import {PreviewTile} from '../internal/PreviewTile/PreviewTile';
import styles from './Attachment.module.css';
import {cn} from '../../core/utils/cn';

/**
 * Карточка файла: `Item` + статус загрузки (`idle` / `uploading` / `error` / `done`).
 * Вариант `preview` — отдельная квадратная плитка `PreviewTile` поверх фото.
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
 *   actions={<ButtonIcon tone="neutral" appearance="ghost" aria-label="Удалить" icon={<IconCross />} />}
 * />
 */
export function Attachment({
	size = 'md',
	variant = 'file',
	status = 'idle',
	media,
	className,
	rootRef,
	tone,
	appearance,
	interactive,
	wrap,
	divider,
	bleed,
	as,
	mediaVariant,
	mediaClassName,
	title,
	titleClassName,
	description,
	descriptionClassName,
	bodyClassName,
	actions,
	actionsClassName,
	...rest
}: AttachmentProps) {
	const isUploading = status === 'uploading';
	const isPreview = variant === 'preview';

	if (isPreview) {
		return (
			<PreviewTile
				{...rest}
				rootRef={rootRef}
				status={status}
				size={size}
				media={media}
				title={title}
				description={description}
				actions={actions}
				mediaClassName={mediaClassName}
				bodyClassName={bodyClassName}
				titleClassName={titleClassName}
				descriptionClassName={descriptionClassName}
				actionsClassName={actionsClassName}
				className={className}
				data-variant='preview'
			/>
		);
	}

	return (
		<Item
			rootRef={rootRef}
			{...rest}
			size={size === 'xs' ? 'sm' : size}
			tone={tone}
			appearance={appearance ?? 'ghost'}
			interactive={interactive}
			wrap={wrap}
			divider={divider}
			bleed={bleed}
			as={as}
			mediaVariant={mediaVariant}
			mediaClassName={cn(mediaClassName, styles.media)}
			bodyClassName={bodyClassName}
			actionsClassName={actionsClassName}
			media={isUploading && media != null ? (
				<>
					{media}
					<span className={styles.uploadOverlay} aria-hidden />
				</>
			) : media}
			title={title}
			description={description}
			titleClassName={cn(styles.title, titleClassName)}
			descriptionClassName={cn(styles.description, descriptionClassName)}
			actions={actions}
			className={cn(styles.attachment, className)}
			data-variant='plain'
			data-status={status !== 'idle' ? status : undefined}
			data-size={size !== 'md' ? size : undefined}
			aria-busy={isUploading || undefined}
			aria-invalid={status === 'error' || undefined}
		/>
	);
}
