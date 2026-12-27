import type React from 'react';
import type {
	ComponentPropsWithoutRef,
	Ref,
} from 'react';
import type {FileListItemProps} from '../FileList';

/** Элемент списка загрузок в `FileUploader` — подмножество строки `FileList.Item`. */
export type FileUploaderFile = Pick<
	FileListItemProps,
	'id' | 'name' | 'size' | 'progress' | 'status' | 'error' | 'previewUrl'
>;

/**
 * Свойства `FileUploader`.
 * Тонкая композиция: `UploadZone` + опциональный `FileList` (Progress внутри строк).
 */
export interface FileUploaderProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'onChange'> {
	/** Файлы для списка под зоной; без массива список не рендерится. */
	files?: FileUploaderFile[];
	/** Выбор / drop из `UploadZone` (native `FileList`). */
	onFiles?: (files: FileList) => void;
	/** Алиас `onFiles`: onChangeValue с нативным `FileList`. */
	onChangeValue?: (files: FileList) => void;
	/** Контент зоны: как у `UploadZone` (children или render-prop `openFileDialog`). */
	children?: React.ReactNode | ((openFileDialog: () => void) => React.ReactNode);
	multiple?: boolean;
	accept?: string;
	disabled?: boolean;
	readOnly?: boolean;
	onRemove?: (id: string) => void;
	onRetry?: (id: string) => void;
	/** Корень виджета. */
	rootRef?: Ref<HTMLDivElement>;
}
