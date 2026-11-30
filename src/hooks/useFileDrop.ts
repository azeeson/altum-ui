import {
	useCallback,
	useEffect,
	useRef,
	useState,
	type DragEvent,
} from 'react';

export type UseFileDropHandlers<T extends Element = Element> = {
	onDragEnter: (event: DragEvent<T>) => void;
	onDragOver: (event: DragEvent<T>) => void;
	onDragLeave: (event: DragEvent<T>) => void;
	onDrop: (event: DragEvent<T>) => void;
};

/**
 * Drag-and-drop файлов на хост: счётчик enter/leave, чтобы `over` не мигал
 * на вложенных узлах. Без колбэка обработчики — no-op, `over` всегда `false`.
 *
 * @param onFiles - Вызов с `FileList` при drop; `undefined` выключает DnD.
 * @returns `over` и drag-хендлеры для хоста.
 *
 * @example
 * const {over, ...drop} = useFileDrop(disabled ? undefined : handleFiles);
 * return <div {...drop}>{over ? 'Drop' : children}</div>;
 */
export function useFileDrop<T extends Element = Element>(
	onFiles?: (files: FileList) => void,
	handlers: Partial<UseFileDropHandlers<T>> = {},
): UseFileDropHandlers<T> & {over: boolean} {
	const [over, setOver] = useState(false);
	const dragCount = useRef(0);
	const onFilesRef = useRef(onFiles);
	const {
		onDragEnter: externalDragEnter,
		onDragOver: externalDragOver,
		onDragLeave: externalDragLeave,
		onDrop: externalDrop,
	} = handlers;

	useEffect(() => {
		onFilesRef.current = onFiles;
		if (!onFiles) dragCount.current = 0;
	});

	const onDragEnter = useCallback((event: DragEvent<T>) => {
		externalDragEnter?.(event);
		if (externalDragEnter && event.defaultPrevented) return;
		if (!onFilesRef.current) return;
		event.preventDefault();
		dragCount.current += 1;
		if (event.dataTransfer.items.length > 0) setOver(true);
	}, [externalDragEnter]);

	const onDragOver = useCallback((event: DragEvent<T>) => {
		externalDragOver?.(event);
		if (externalDragOver && event.defaultPrevented) return;
		if (!onFilesRef.current) return;
		event.preventDefault();
	}, [externalDragOver]);

	const onDragLeave = useCallback((event: DragEvent<T>) => {
		externalDragLeave?.(event);
		if (externalDragLeave && event.defaultPrevented) return;
		if (!onFilesRef.current) return;
		event.preventDefault();
		dragCount.current -= 1;
		if (dragCount.current <= 0) {
			dragCount.current = 0;
			setOver(false);
		}
	}, [externalDragLeave]);

	const onDrop = useCallback((event: DragEvent<T>) => {
		externalDrop?.(event);
		if (externalDrop && event.defaultPrevented) return;
		const emit = onFilesRef.current;
		if (!emit) return;
		event.preventDefault();
		dragCount.current = 0;
		setOver(false);
		const files = event.dataTransfer.files;
		if (files.length) emit(files);
	}, [externalDrop]);

	return {
		over: onFiles ? over : false,
		onDragEnter,
		onDragOver,
		onDragLeave,
		onDrop,
	};
}
