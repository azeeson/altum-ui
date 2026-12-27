import type {FileUploaderProps} from './FileUploader.types';
export type {
	FileUploaderFile,
	FileUploaderProps,
} from './FileUploader.types';

import {UploadZone} from '../UploadZone/UploadZone';
import {FileList} from '../FileList/FileList';
import {Flex} from '../Flex/Flex';

/**
 * Зона загрузки + опциональный список файлов со статусом и Progress.
 * Собирает `UploadZone` и `FileList` без собственного chrome.
 *
 * @component
 * @example
 * <FileUploader
 *   files={[{id: '1', name: 'report.pdf', status: 'uploading', progress: 40}]}
 *   onFiles={(list) => addFiles(list)}
 * />
 */
export function FileUploader({
	files,
	onFiles,
	onChangeValue,
	children,
	multiple = true,
	accept,
	disabled = false,
	readOnly = false,
	onRemove,
	onRetry,
	className,
	rootRef,
	...rest
}: FileUploaderProps) {
	const showList = files != null && files.length > 0;

	return (
		<Flex
			direction='column'
			gap='md'
			wrap={false}
			rootRef={rootRef}
			className={className}
			{...rest}
		>
			<UploadZone
				multiple={multiple}
				accept={accept}
				disabled={disabled}
				readOnly={readOnly}
				onChangeValue={onChangeValue ?? onFiles}
			>
				{children}
			</UploadZone>
			{showList ? (
				<FileList
					items={files}
					onRemove={onRemove}
					onRetry={onRetry}
				/>
			) : null}
		</Flex>
	);
}
