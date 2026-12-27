import type {ComponentPropsWithoutRef, ReactNode, Ref} from 'react';
import type {FileStatus} from '../../../types/fileStatus';
import styles from './PreviewTile.module.css';
import {cn} from '../../../core/utils/cn';

export interface PreviewTileProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
	media?: ReactNode;
	title?: ReactNode;
	description?: ReactNode;
	actions?: ReactNode;
	status?: FileStatus;
	size?: 'md' | 'sm' | 'xs';
	rootRef?: Ref<HTMLDivElement>;
	mediaClassName?: string;
	bodyClassName?: string;
	titleClassName?: string;
	descriptionClassName?: string;
	actionsClassName?: string;
}

/**
 * Квадратная плитка превью изображения. Не использует `Item`/`MediaItem`,
 * чтобы слой медиа 0 → 1 → 2 → 3 не зависел от раскладки строки.
 */
export function PreviewTile({
	media,
	title,
	description,
	actions,
	status = 'idle',
	size = 'md',
	className,
	rootRef,
	mediaClassName,
	bodyClassName,
	titleClassName,
	descriptionClassName,
	actionsClassName,
	...rest
}: PreviewTileProps) {
	const uploading = status === 'uploading';
	return (
		<div
			ref={rootRef}
			{...rest}
			className={cn(styles.tile, className)}
			data-variant='preview'
			data-status={status !== 'idle' ? status : undefined}
			data-size={size !== 'md' ? size : undefined}
			aria-busy={uploading || undefined}
			aria-invalid={status === 'error' || undefined}
		>
			<div className={cn(styles.media, mediaClassName)}>
				{media}
				{uploading ? <span className={styles.uploadOverlay} aria-hidden /> : null}
			</div>
			{(title != null || description != null) ? (
				<div className={cn(styles.body, bodyClassName)}>
					{title != null ? (
						<div className={cn(styles.title, titleClassName)}>
							{title}
						</div>
					) : null}
					{description != null ? (
						<div className={cn(styles.description, descriptionClassName)}>
							{description}
						</div>
					) : null}
				</div>
			) : null}
			{actions != null ? (
				<div className={cn(styles.actions, actionsClassName)}>
					{actions}
				</div>
			) : null}
		</div>
	);
}
