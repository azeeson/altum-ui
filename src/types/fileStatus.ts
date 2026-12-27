/**
 * Статус загрузки файла в `Attachment`, `FileList`, `FileUploader`.
 * Единый словарь: `idle` — ждёт, `uploading` — идёт, `done` — готов, `error` — ошибка.
 */
export type FileStatus = 'idle' | 'uploading' | 'done' | 'error';
