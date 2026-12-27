import type React from 'react';
import type {
	ChangeEventHandler,
	ComponentPropsWithoutRef,
	Ref,
} from 'react';

/**
 * Свойства `UploadZone`.
 */
export interface UploadZoneProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'onChange'> {
	/** Нативное событие `change` скрытого file-input. */
	onChange?: ChangeEventHandler<HTMLInputElement>;
	/** Выбранные файлы без native event. */
	onChangeValue?: (files: FileList) => void;
	multiple?: boolean;
	/** Нативная подсказка типов для диалога выбора; не валидирует файлы и не фильтрует drag-and-drop. */
	accept?: string;
	/** Доступное имя скрытого file-input. @default локализованное «Выберите файлы» */
	inputLabel?: string;
	children?: React.ReactNode | ((openFileDialog: () => void) => React.ReactNode);
	readOnly?: boolean;
	disabled?: boolean;
	/** DOM-узел зоны. */
	rootRef?: Ref<HTMLDivElement>;
}
