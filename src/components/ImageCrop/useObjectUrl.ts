import {useEffect, useRef, useSyncExternalStore} from 'react';

interface ObjectUrlStore {
	url: string | null;
	listeners: Set<() => void>;
	subscribe: (listener: () => void) => () => void;
	getSnapshot: () => string | null;
}

function createObjectUrlStore(): ObjectUrlStore {
	const listeners = new Set<() => void>();
	const store: ObjectUrlStore = {
		url: null,
		listeners,
		subscribe(listener) {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		},
		getSnapshot() {
			return store.url;
		},
	};
	return store;
}

function getServerObjectUrl(): null {
	return null;
}

function publish(store: ObjectUrlStore, url: string | null) {
	if (store.url === url) return;
	store.url = url;
	store.listeners.forEach((listener) => {
		listener();
	});
}

/**
 * Blob URL для `file`, пока диалог открыт.
 * Ссылка создаётся внутри эффекта и кладётся в ref-store: StrictMode снимает
 * эффект и запускает его снова, каждый запуск создаёт новый URL.
 * Предыдущий URL отзывается микротаском после публикации следующего,
 * на смене `file`, при `open=false` и при размонтировании.
 *
 * @param file - Файл изображения. Без файла blob URL нет.
 * @param open - Пока `false`, ссылка отзывается.
 * @returns Актуальный blob URL или `null`, никогда уже отозванный.
 *
 * @example
 * const src = useObjectUrl(file, open);
 */
export function useObjectUrl(file: File | null | undefined, open: boolean): string | null {
	const storeRef = useRef<ObjectUrlStore | null>(null);
	if (storeRef.current === null) storeRef.current = createObjectUrlStore();
	const store = storeRef.current;

	useEffect(() => {
		if (!open || file == null) {
			const current = store.url;
			publish(store, null);
			if (current !== null) {
				queueMicrotask(() => {
					URL.revokeObjectURL(current);
				});
			}
			return undefined;
		}

		const url = URL.createObjectURL(file);
		const previous = store.url;
		publish(store, url);
		if (previous !== null) {
			queueMicrotask(() => {
				URL.revokeObjectURL(previous);
			});
		}

		return () => {
			if (store.url === url) publish(store, null);
			queueMicrotask(() => {
				URL.revokeObjectURL(url);
			});
		};
	}, [file, open, store]);

	return useSyncExternalStore(store.subscribe, store.getSnapshot, getServerObjectUrl);
}
