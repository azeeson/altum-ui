import {test, expect} from '@playwright/test';
import {visitStory} from '../helpers/storybook';

test.describe('Media', () => {
	test('показывает локальное демо-изображение', async ({page}) => {
		await visitStory(page, 'altum-components-media--playground');
		await expect(page.locator('#storybook-root img').first()).toHaveAttribute('src', /\/images\/img00001\.jpeg/);
	});
});

test.describe('ImageGallery', () => {
	test('рендерит изображения галереи', async ({page}) => {
		await visitStory(page, 'altum-components-imagegallery--playground');
		const image = page.locator('#storybook-root img').first();
		await expect(image).toBeVisible();
		await expect(image).toHaveAttribute('src', /\/images\/img00001\.jpeg/);
	});

	test('одно изображение без стрелок', async ({page}) => {
		await visitStory(page, 'altum-components-imagegallery--single-image');
		await expect(page.locator('#storybook-root img').first()).toBeVisible();
		await expect(page.getByRole('button', {name: 'Предыдущее изображение'})).toHaveCount(0);
		await expect(page.getByRole('button', {name: 'Следующее изображение'})).toHaveCount(0);
	});
});

test.describe('ImageLightbox', () => {
	test('открывает диалог lightbox и закрывается по Escape', async ({page}) => {
		await visitStory(page, 'altum-components-imagelightbox--playground');
		await page.getByRole('button', {name: /Открыть lightbox/i}).click();
		await expect(page.getByRole('dialog')).toBeVisible();
		await expect(page.getByRole('dialog').locator('img').first()).toHaveAttribute('src', /\/images\/img00001\.jpeg/);
		await page.keyboard.press('Escape');
		await expect(page.getByRole('dialog')).toBeHidden({timeout: 3000});
	});
});

test.describe('ImageCrop', () => {
	test('открывает диалог кадрирования после выбора изображения', async ({page}) => {
		await visitStory(page, 'altum-components-imagecrop--with-upload-zone');
		await page.locator('input[type="file"]').setInputFiles({
			name: 'photo.png',
			mimeType: 'image/png',
			buffer: Buffer.from(
				'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
				'base64',
			),
		});
		await expect(page.getByRole('dialog')).toBeVisible({timeout: 5000});
	});

	test('уголки масштаба остаются внутри области кадрирования', async ({page}) => {
		await visitStory(page, 'altum-components-imagecrop--playground');
		await page.getByRole('button', {name: /Обрезать|Crop/i}).click();
		await expect(page.getByRole('dialog')).toBeVisible({timeout: 5000});
		await expect(page.locator('[data-corner]')).toHaveCount(4);
		const result = await page.evaluate(() => {
			const dialog = document.querySelector('dialog[open]');
			const viewport = dialog?.querySelector('[class*="ImageCrop-module__viewport"]');
			if (!viewport) return null;
			const frame = viewport.getBoundingClientRect();
			const corners = [...(dialog?.querySelectorAll('[data-corner]') ?? [])];
			return corners.every((corner) => {
				const rect = corner.getBoundingClientRect();
				return rect.left >= frame.left - 1
					&& rect.right <= frame.right + 1
					&& rect.top >= frame.top - 1
					&& rect.bottom <= frame.bottom + 1;
			});
		});
		expect(result).toBe(true);
	});
});

test.describe('UploadZone', () => {
	test('показывает число выбранных файлов после выбора файла', async ({page}) => {
		await visitStory(page, 'altum-components-uploadzone--playground');
		await page.locator('input[type="file"]').setInputFiles({
			name: 'note.txt',
			mimeType: 'text/plain',
			buffer: Buffer.from('hello'),
		});
		await expect(page.getByText(/Выбран 1 файл|1 file selected/i)).toBeVisible();
	});
});

test.describe('FileList', () => {
	test('показывает список файлов', async ({page}) => {
		await visitStory(page, 'altum-components-filelist--playground');
		await expect(page.getByText('contract.pdf')).toBeVisible();
	});

	test('автономный Item вызывает retry/remove с собственным id и держит preview 40×40', async ({page}) => {
		await visitStory(page, 'altum-components-filelist--standalone-item');
		const item = page.getByTestId('standalone-file');
		const image = item.locator('img');
		const imageBox = await image.boundingBox();
		expect(imageBox!.width).toBe(40);
		expect(imageBox!.height).toBe(40);
		await page.getByRole('button', {name: 'Повторить standalone'}).click();
		await expect(page.getByTestId('standalone-action')).toHaveText('retry:standalone-file');
		await page.getByRole('button', {name: 'Удалить standalone'}).click();
		await expect(page.getByTestId('standalone-action')).toHaveText('remove:standalone-file');
	});

	test('uploading progress расположен отдельно от meta', async ({page}) => {
		await visitStory(page, 'altum-components-filelist--playground');
		const item = page.locator('[data-file-id="2"]');
		const meta = item.getByText('62%');
		const progress = item.getByRole('progressbar');
		await expect(meta).toBeVisible();
		await expect(progress).toBeVisible();
		const metaBox = await meta.boundingBox();
		const progressBox = await progress.boundingBox();
		expect(progressBox!.y).toBeGreaterThanOrEqual(metaBox!.y + metaBox!.height);
	});
});

test.describe('Rating', () => {
	test('меняет выбранное значение', async ({page}) => {
		await visitStory(page, 'altum-components-rating--playground');
		await expect(page.getByText(/Выбрано:\s*3/)).toBeVisible();
		await page.getByRole('radio').nth(4).click();
		await expect(page.getByText(/Выбрано:\s*5/)).toBeVisible();
	});
});

test.describe('ColorSwatchGroup', () => {
	test('выбирает образец в radiogroup', async ({page}) => {
		await visitStory(page, 'altum-components-colorswatchgroup--playground');
		const group = page.getByRole('radiogroup');
		await expect(group).toBeVisible();
		const radios = group.getByRole('radio');
		await radios.nth(1).click();
		await expect(radios.nth(1)).toBeChecked();
	});

	test('образцы залиты цветом палитры', async ({page}) => {
		await visitStory(page, 'altum-components-colorswatchgroup--playground');
		const first = page.getByRole('radio').first();
		const backgroundColor = await first.evaluate((el) => getComputedStyle(el, '::before').backgroundColor);
		expect(backgroundColor).toBe('rgb(239, 68, 68)');
	});
});

test.describe('Calendar', () => {
	test('переходит к следующему месяцу', async ({page}) => {
		await visitStory(page, 'altum-components-calendar--playground');
		await expect(page.getByRole('grid')).toBeVisible();
		await page.getByRole('button', {name: /следующ|next/i}).click();
		await expect(page.getByRole('grid')).toBeVisible();
	});

	test('месяц и год в заголовке — ghost-кнопки', async ({page}) => {
		await visitStory(page, 'altum-components-calendar--playground');
		const month = page.getByRole('button', {name: /Выбрать месяц/i});
		const year = page.getByRole('button', {name: /Выбрать год/i});
		await expect(month).toHaveAttribute('data-appearance', 'ghost');
		await expect(month).toHaveAttribute('data-tone', 'neutral');
		await expect(year).toHaveAttribute('data-appearance', 'ghost');
		await expect(year).toHaveAttribute('data-tone', 'neutral');
	});

	test('диапазон — непрерывная лента с плоскими внутренними углами', async ({page}) => {
		await visitStory(page, 'altum-components-calendar--range');
		const start = page.locator('[data-date="2026-09-08"]');
		const middle = page.locator('[data-date="2026-09-09"]');
		const end = page.locator('[data-date="2026-09-12"]');
		await expect(start).toHaveAttribute('data-range-start', '');
		await expect(middle).toHaveAttribute('data-in-range', '');
		await expect(end).toHaveAttribute('data-range-end', '');
		await expect(middle).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
		await expect(start).toHaveCSS('border-top-right-radius', '0px');
		await expect(start).toHaveCSS('border-bottom-right-radius', '0px');
		await expect(end).toHaveCSS('border-top-left-radius', '0px');
		await expect(end).toHaveCSS('border-bottom-left-radius', '0px');
	});
});

test.describe('DateRangeField', () => {
	test('пустой лейбл не приподнят', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-daterangefield--playground');
		const label = page.locator('label').filter({hasText: 'Период отчёта'});
		await expect(label).toBeVisible();
		const scaleX = await label.evaluate((el) => {
			const transform = getComputedStyle(el).transform;
			if (!transform || transform === 'none') return 1;
			return new DOMMatrixReadOnly(transform).a;
		});
		expect(scaleX).toBeCloseTo(1, 2);
	});

	test('открывает календарь диапазона', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-daterangefield--playground');
		await page.getByLabel('Период отчёта').click();
		await expect(page.getByRole('grid')).toBeVisible();
	});

	test('split: календарь закрывается после ухода со второго поля', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-daterangefield--variants');
		const start = page.getByLabel('С', {exact: true});
		const end = page.getByLabel('По', {exact: true});
		await start.click();
		await expect(page.getByRole('grid')).toBeVisible();
		await end.click();
		await expect(page.getByRole('grid')).toBeVisible();
		await page.getByText('layout="single"').click();
		await expect(page.getByRole('grid')).toBeHidden();
	});
});

test.describe('DayStripCalendar', () => {
	test('шапка листает окно и не меняет выбранный день', async ({page}) => {
		await visitStory(page, 'altum-components-daystripcalendar--playground');
		const selected = page.getByText(/Выбрано:/);
		const before = (await selected.innerText()).trim();
		const listbox = page.getByRole('listbox', {name: /Дни|Days/i});
		const firstBefore = (await listbox.getByRole('option').first().innerText()).trim();
		await page.getByRole('button', {name: /Следующий день|Next day/i}).click();
		await expect(selected).toHaveText(before);
		await expect(listbox.getByRole('option').first()).not.toHaveText(firstBefore);
	});

	test('сдвигает полосу, когда выбранный день выходит за край', async ({page}) => {
		await visitStory(page, 'altum-components-daystripcalendar--playground');
		const listbox = page.getByRole('listbox', {name: /Дни|Days/i});
		await listbox.getByRole('option').last().click();
		const firstBefore = (await listbox.getByRole('option').first().innerText()).trim();
		await page.getByRole('button', {name: /Следующий день|Next day/i}).click();
		await expect(listbox.getByRole('option').first()).not.toHaveText(firstBefore);
	});

	test('выбирает другой день в полосе', async ({page}) => {
		await visitStory(page, 'altum-components-daystripcalendar--playground');
		const selected = page.getByText(/Выбрано:/);
		await expect(selected).toBeVisible();
		const before = (await selected.innerText()).trim();
		await page.getByRole('option', {selected: false}).first().click();
		await expect(selected).not.toHaveText(before);
	});
});

test.describe('TimeField', () => {
	test('показывает списки часов и минут', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-timefield--playground');
		await page.getByRole('textbox').click();
		await expect(page.getByRole('listbox', {name: /Часы|Hours/i})).toBeVisible();
		await expect(page.getByRole('listbox', {name: /Минуты|Minutes/i})).toBeVisible();
	});
});

test.describe('TimeField — Chromium touch', () => {
	test.use({
		hasTouch: true,
		isMobile: true,
		viewport: {
			width: 390,
			height: 844
		},
	});

	test('tap выбирает час, ручной invalid показывает ошибку и valid очищает её', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-timefield--playground');
		const input = page.getByRole('textbox');
		await input.tap();
		const hours = page.getByRole('listbox', {name: /Часы|Hours/i});
		await expect(hours).toBeVisible();
		await hours.getByRole('option', {
			name: '09',
			exact: true
		}).tap();
		await expect(input).toHaveValue('09:00');

		await input.fill('25:99');
		await input.blur();
		await expect(input).toHaveValue('25:99');
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		const error = page.getByText('Введите время в диапазоне 00:00–23:59');
		await expect(error).toBeVisible();
		const errorId = await error.getAttribute('id');
		expect(errorId).toBeTruthy();
		expect((await input.getAttribute('aria-describedby'))?.split(/\s+/)).toContain(errorId);

		await input.fill('23:59');
		await input.blur();
		await expect(input).toHaveValue('23:59');
		await expect(input).not.toHaveAttribute('aria-invalid', 'true');
		await expect(error).toHaveCount(0);
	});
});

test.describe('BarChart', () => {
	test('hover-подсказка имеет отступ справа от текста', async ({page}) => {
		await visitStory(page, 'altum-components-barchart--playground');
		const bar = page.locator('[data-bar]').nth(1);
		await bar.hover();

		const bubbleText = page.locator('svg text', {hasText: 'Вт: 19'});
		await expect(bubbleText).toBeVisible();

		const bubbleRect = bubbleText.locator('..').locator('rect');
		const textBox = await bubbleText.boundingBox();
		const rectBox = await bubbleRect.boundingBox();
		expect(textBox).not.toBeNull();
		expect(rectBox).not.toBeNull();
		if (textBox && rectBox) {
			const rightPadding = rectBox.x + rectBox.width - (textBox.x + textBox.width);
			expect(rightPadding).toBeGreaterThanOrEqual(8);
		}
	});
});
