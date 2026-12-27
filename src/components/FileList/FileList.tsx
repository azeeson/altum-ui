import type {FileListItemProps, FileListRootProps} from './FileList.types';
export type {FileListItemStatus, FileListItemProps, FileListRootProps} from './FileList.types';

import {Attachment} from '../Attachment/Attachment';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Progress} from '../Progress/Progress';
import {IconDocument} from '../../icons/icons/IconDocument';
import {IconCross} from '../../icons/icons/IconCross';
import {IconTimeReverse} from '../../icons/icons/IconTimeReverse';
import styles from './FileList.module.css';
import {cn} from '../../core/utils/cn';
import {formatBytes} from '../../core/utils/form';
import {useLocale} from '../../locales/localeContext';
import {fileListRu as ru_fileList} from '../../locales/domains/data';

const localeFallback = {
	fileList: ru_fileList,
};

export function FileListItem({
	id,
	name,
	size,
	progress,
	status: providedStatus,
	error,
	previewUrl,
	onRemove,
	onRetry,
	removeLabel,
	retryLabel,
	attachmentSize = 'sm',
	className,
	rootRef,
	itemRef,
	...rest
}: FileListItemProps) {
	const {t} = useLocale(localeFallback);
	const status = providedStatus ?? (progress != null && progress < 100 ? 'uploading' : 'idle');
	const formattedSize = typeof size === 'string' ? size : size != null ? formatBytes(size) : undefined;
	const progressPercent = status === 'uploading' && progress != null ? `${Math.round(progress)}%` : undefined;
	const retry = status === 'error' && onRetry;
	const isPreview = Boolean(previewUrl);
	const showMeta = Boolean(formattedSize || progressPercent || (status === 'error' && error));

	return (
		<li
			ref={rootRef ?? itemRef}
			{...rest}
			className={cn(styles.item, className)}
			data-status={status}
			data-file-id={id}
		>
			<Attachment
				size={attachmentSize}
				status={status}
				data-flat=''
				data-thumb={isPreview ? '' : undefined}
				media={isPreview ? <img src={previewUrl} alt='' /> : (
					<IconDocument
						size={attachmentSize === 'xs'
							? 'var(--altum-control-icon-size-sm)'
							: 'var(--altum-control-icon-size-md)'}
						aria-hidden
					/>
				)}
				title={name}
				description={showMeta ? (
					<span className={styles.metaContainer}>
						{formattedSize ? <span>
							{formattedSize}
						</span> : null}
						{progressPercent ? <span>
							{progressPercent}
						</span> : null}
						{status === 'error' && error ? <span>
							{error}
						</span> : null}
					</span>
				) : undefined}
				actions={(onRemove || retry) ? (
					<>
						{retry ? (
							<ButtonIcon
								size='sm'
								tone='neutral'
								appearance='ghost'
								aria-label={retryLabel ?? t('fileList.retry')}
								icon={<IconTimeReverse aria-hidden />}
								onClick={() => onRetry?.(id)}
							/>
						) : null}
						{onRemove ? (
							<ButtonIcon
								size='sm'
								tone='neutral'
								appearance='ghost'
								aria-label={removeLabel ?? t('fileList.remove')}
								icon={<IconCross aria-hidden />}
								onClick={() => onRemove(id)}
							/>
						) : null}
					</>
				) : undefined}
			/>
			{status === 'uploading' && (
				<Progress
					percentage={progress ?? 0}
					indeterminate={progress == null}
					showValueText={false}
					size='sm'
					className={styles.progress}
					aria-label={`${t('fileList.uploading')}: ${name}`}
				/>
			)}
		</li>
	);
}

/**
 * Список файлов на базе **Attachment**: статус загрузки, retry и удаление.
 * Плоский `items` и compound `FileList.Item` можно смешивать.
 * Строка с `previewUrl` остаётся горизонтальной: миниатюра 40×40 слева, прогресс отдельной полосой снизу.
 *
 * @component
 * @example
 * <FileList
 *   items={[{id: '1', name: 'report.pdf', status: 'done'}]}
 *   onRemove={(id) => remove(id)}
 * />
 */
function FileListRoot({
	children,
	items,
	onRemove,
	onRetry,
	className,
	style,
	rootRef,
	...rest
}: FileListRootProps) {
	return (
		<ul
			ref={rootRef}
			{...rest}
			className={cn(styles.list, className)}
			style={style}
		>
			{items?.map((item) => (
				<FileListItem
					key={item.id}
					{...item}
					onRemove={item.onRemove ?? onRemove}
					onRetry={item.onRetry ?? onRetry}
				/>
			))}
			{children}
		</ul>
	);
}

export const FileList = Object.assign(FileListRoot, {
	Root: FileListRoot,
	Item: FileListItem,
});
