export const avatarRu = {
	status: {
		online: 'В сети',
		offline: 'Не в сети',
		busy: 'Занят',
		away: 'Отошёл',
	},
} as const;

export const avatarEn = {
	status: {
		online: 'Online',
		offline: 'Offline',
		busy: 'Busy',
		away: 'Away',
	},
};

export const chartRu = {
	bar: 'Столбчатый график',
	line: 'Линейный график',
	donut: 'Круговая диаграмма',
} as const;

export const chartEn = {
	bar: 'Bar chart',
	line: 'Line chart',
	donut: 'Donut chart',
};

export const chipRu = {
	remove: 'Удалить',
	groupChips: 'Чипы',
} as const;

export const chipEn = {
	remove: 'Remove',
	groupChips: 'Chips',
};

export const fileListRu = {
	remove: 'Удалить',
	retry: 'Повторить',
	uploading: 'Загрузка файла',
} as const;

export const fileListEn = {
	remove: 'Remove',
	retry: 'Retry',
	uploading: 'Uploading file',
};

export const imageCropRu = {
	title: 'Обрезка изображения',
	confirm: 'Применить',
	cancel: 'Отмена',
	choose: 'Выберите изображение',
	hint: 'Перетащите изображение или измените масштаб за углы',
	loadError: 'Не удалось загрузить изображение',
	cropError: 'Не удалось обрезать изображение',
	exportError: 'Не удалось экспортировать изображение',
	scaleHandle: 'Масштаб {corner}',
} as const;

export const imageCropEn = {
	title: 'Crop image',
	confirm: 'Apply',
	cancel: 'Cancel',
	choose: 'Choose an image',
	hint: 'Drag the image or scale from the corners',
	loadError: 'Failed to load image',
	cropError: 'Failed to crop image',
	exportError: 'Failed to export image',
	scaleHandle: 'Scale {corner}',
};

export const imageGalleryRu = {
	empty: 'Нет изображений',
	prev: 'Предыдущее изображение',
	next: 'Следующее изображение',
	imageN: 'Изображение {index}',
	thumbnails: 'Миниатюры',
} as const;

export const imageGalleryEn = {
	empty: 'No images',
	prev: 'Previous image',
	next: 'Next image',
	imageN: 'Image {index}',
	thumbnails: 'Thumbnails',
};

export const paginationRu = {
	ariaLabel: 'Пагинация',
	prev: 'Предыдущая страница',
	next: 'Следующая страница',
	page: 'Страница {page}',
	summary: '{start}–{end} из {total}',
	pageSizeLabel: 'На странице',
} as const;

export const paginationEn = {
	ariaLabel: 'Pagination',
	prev: 'Previous page',
	next: 'Next page',
	page: 'Page {page}',
	summary: '{start}–{end} of {total}',
	pageSizeLabel: 'Per page',
};

export const sortableRu = {
	moveUp: 'Переместить вверх',
	moveDown: 'Переместить вниз',
	moved: 'Позиция {position} из {total}: элемент перемещён',
	dragItem: 'Перетащить элемент',
} as const;

export const sortableEn = {
	moveUp: 'Move up',
	moveDown: 'Move down',
	moved: 'Position {position} of {total}: item moved',
	dragItem: 'Drag item',
};

export const tableRu = {
	expandColumn: 'Развернуть',
	selectAll: 'Выбрать все строки',
	selectRow: 'Выбрать строку {id}',
	resizeColumn: 'Изменить ширину: {header}',
	emptyTitle: 'Нет данных',
	loading: 'Загрузка данных таблицы…',
	recovery: {
		one: 'Загрузка завершена: {count} строка.',
		few: 'Загрузка завершена: {count} строки.',
		many: 'Загрузка завершена: {count} строк.',
	},
	rowActions: 'Действия строки',
	scrollRegion: 'Таблица',
	scrollHint: 'Прокрутите таблицу по горизонтали, чтобы увидеть все столбцы. С клавиатуры используйте стрелки.',
} as const;

export const tableEn = {
	expandColumn: 'Expand',
	selectAll: 'Select all rows',
	selectRow: 'Select row {id}',
	resizeColumn: 'Resize {header}',
	emptyTitle: 'No data',
	loading: 'Loading table data…',
	recovery: {
		one: 'Loading complete: {count} row.',
		few: 'Loading complete: {count} rows.',
		many: 'Loading complete: {count} rows.',
	},
	rowActions: 'Row actions',
	scrollRegion: 'Table',
	scrollHint: 'Scroll the table horizontally to see all columns. With a keyboard, use the arrow keys.',
};

export const uploadRu = {
	dropHint: 'Перетащите файлы сюда или',
	choose: 'выберите',
	selectedCount: {
		one: 'Выбран {count} файл',
		few: 'Выбрано {count} файла',
		many: 'Выбрано {count} файлов',
	},
	release: 'Отпустите файл для загрузки',
	inputLabel: 'Выберите файлы',
} as const;

export const uploadEn = {
	dropHint: 'Drop files here or',
	choose: 'browse',
	selectedCount: {
		one: '{count} file selected',
		few: '{count} files selected',
		many: '{count} files selected',
	},
	release: 'Release to upload',
	inputLabel: 'Choose files',
};

export const virtualListRu = {
	ariaLabel: 'Список',
	empty: 'Пока нет элементов',
	loading: 'Загрузка списка…',
} as const;

export const virtualListEn = {
	ariaLabel: 'List',
	empty: 'No items yet',
	loading: 'Loading list…',
};
