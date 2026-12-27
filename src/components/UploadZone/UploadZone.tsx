import type {
	UploadZoneProps,
} from './UploadZone.types';
export type {
	UploadZoneProps,
} from './UploadZone.types';

import {
	useRef,
	useState,
	type ChangeEvent,
} from 'react';
import styles from './UploadZone.module.css';
import visuallyHidden from '../../styles/visuallyHidden.module.css';
import {cn} from '../../core/utils/cn';
import {useFallbackId} from '../../core/utils/useFallbackId';
import {useFileDrop} from '../../hooks/useFileDrop';
import {useLocale} from '../../locales/localeContext';
import {uploadRu as ru_upload} from '../../locales/domains/data';

const localeFallback = {
	upload: ru_upload,
};



/**
 * Зона загрузки файлов drag-and-drop с скрытым input и render-prop для кастомного триггера.
 *
 * @component
 * @example
 * <UploadZone onChangeValue={(files) => upload(files)}>
 *   Перетащите файл или нажмите для выбора
 * </UploadZone>
 */
export const UploadZone = ({
	onChange,
	onChangeValue,
	onDragEnter,
	onDragOver,
	onDragLeave,
	onDrop,
	multiple = true,
	accept,
	inputLabel,
	className,
	children,
	readOnly = false,
	disabled = false,
	id,
	rootRef,
	...rest
}: UploadZoneProps) => {
	const {t} = useLocale(localeFallback);
	const inputId = useFallbackId(id ? `${id}-file` : undefined);
	const [selectedText, setSelectedText] = useState('');
	const fileInputRef = useRef<HTMLInputElement>(null);
	const isInteractive = !disabled && !readOnly;

	const processFiles = (files: FileList) => {
		if (!files.length) return;
		setSelectedText(t('upload.selectedCount', {count: files.length}));
		onChangeValue?.(files);
	};
	const handleFileInputChange = (event: ChangeEvent<HTMLInputElement>) => {
		onChange?.(event);
		if (event.target.files) processFiles(event.target.files);
	};
	const openFileDialog = () => {
		fileInputRef.current?.click();
	};

	const {
		over,
		onDragEnter: handleDragEnter,
		onDragOver: handleDragOver,
		onDragLeave: handleDragLeave,
		onDrop: handleDrop,
	} = useFileDrop<HTMLDivElement>(isInteractive ? processFiles : undefined, {
		onDragEnter,
		onDragOver,
		onDragLeave,
		onDrop,
	});
	const isCustom = children != null;

	return (
		<div
			ref={rootRef}
			id={id}
			className={cn(styles.container, className)}
			data-custom={isCustom ? '' : undefined}
			data-readonly={readOnly && !disabled ? '' : undefined}
			data-disabled={disabled ? '' : undefined}
			data-over={over ? '' : undefined}
			aria-readonly={readOnly && !disabled || undefined}
			aria-disabled={disabled || undefined}
			{...rest}
			onDragEnter={handleDragEnter}
			onDragOver={handleDragOver}
			onDragLeave={handleDragLeave}
			onDrop={handleDrop}
		>
			<input
				id={inputId}
				type='file'
				accept={accept}
				multiple={multiple}
				aria-label={inputLabel ?? t('upload.inputLabel')}
				disabled={!isInteractive}
				className={visuallyHidden.root}
				ref={fileInputRef}
				onChange={handleFileInputChange}
			/>
			{isCustom
				? (typeof children === 'function' ? children(openFileDialog) : children)
				: (
					<label htmlFor={inputId} className={styles.uploadLabel}>
						<span className={styles.uploadIcon} aria-hidden>
							↑
						</span>
						<span className={styles.uploadText}>
							{selectedText || (
								<>
									{t('upload.dropHint')}
									{' '}
									<span className={styles.accentText}>
										{t('upload.choose')}
									</span>
								</>
							)}
						</span>
					</label>
				)}
			{over && (
				<div className={styles.overlay}>
					<span className={styles.uploadIcon} aria-hidden>
						↓
					</span>
					{t('upload.release')}
				</div>
			)}
		</div>
	);
};
