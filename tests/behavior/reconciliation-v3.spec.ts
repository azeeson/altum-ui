import {test, expect} from '@playwright/test';
import {visitStory} from '../helpers/storybook';
import {contrastRatio} from '../helpers/contrast';

type CenteredMark = {
	dx: number;
	dy: number;
	width: number;
	height: number;
	variant: string | null;
};

async function readCheckboxMarks(page: import('@playwright/test').Page): Promise<CenteredMark[]> {
	return page.locator('#storybook-root label').evaluateAll((nodes) => nodes.map((node) => {
		const box = node.querySelector<HTMLElement>('span[class*="box"]');
		const mark = node.querySelector<SVGElement>('svg');
		if (!box || !mark) throw new Error('Checkbox box/mark не найден');
		const boxRect = box.getBoundingClientRect();
		const markRect = mark.getBoundingClientRect();
		const style = getComputedStyle(mark);
		return {
			dx: (markRect.x + markRect.width / 2) - (boxRect.x + boxRect.width / 2),
			dy: (markRect.y + markRect.height / 2) - (boxRect.y + boxRect.height / 2),
			width: Number.parseFloat(style.width),
			height: Number.parseFloat(style.height),
			variant: mark.getAttribute('data-variant'),
		};
	}));
}

test.describe('Altum v3 reconciliation', () => {
	test('Checkbox: галочка и тире по центру, пропорция не сплющена', async ({page}) => {
		for (const story of ['altum-components-checkbox--sizes', 'altum-components-checkbox--task-mode', 'altum-components-checkbox--indeterminate',]) {
			await visitStory(page, story);
			const marks = await readCheckboxMarks(page);
			expect(marks.length).toBeGreaterThan(0);
			for (const mark of marks) {
				expect(Math.abs(mark.dx), story).toBeLessThanOrEqual(0.5);
				expect(Math.abs(mark.dy), story).toBeLessThanOrEqual(0.5);
				if (mark.variant === 'check') {
					expect(mark.width / mark.height, story).toBeCloseTo(1.2, 1);
				}
			}
		}
	});

	test('Radio: точка остаётся в центре бокса во всех размерах', async ({page}) => {
		await visitStory(page, 'altum-components-radio--sizes');
		const dots = await page.locator('#storybook-root label').evaluateAll((nodes) => nodes.map((node) => {
			const box = node.querySelector<HTMLElement>('span[class*="box"]');
			if (!box) throw new Error('Radio box не найден');
			const style = getComputedStyle(box);
			const dot = getComputedStyle(box, '::after');
			const border = Number.parseFloat(style.borderLeftWidth);
			const paddingBox = box.getBoundingClientRect().width - border * 2;
			return {
				display: style.display,
				left: Number.parseFloat(dot.left),
				top: Number.parseFloat(dot.top),
				expected: paddingBox / 2,
			};
		}));
		expect(dots.length).toBe(3);
		for (const dot of dots) {
			expect(dot.display).toBe('flex');
			expect(dot.left).toBeCloseTo(dot.expected, 1);
			expect(dot.top).toBeCloseTo(dot.expected, 1);
		}
	});

	test('Поля: аффикс-кнопки симметричны, а крестик отстоит от календаря на 4px', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-datefield--sizes');
		const fields = await page.locator('#storybook-root [data-field]').evaluateAll((nodes) => nodes.map((node) => {
			const chrome = node.querySelector<HTMLElement>('[data-field-chrome]');
			const calendar = [...node.querySelectorAll<HTMLButtonElement>('button')]
				.find((button) => button.getAttribute('aria-label') === 'Открыть календарь');
			if (!chrome || !calendar) throw new Error('DateField geometry неполна');
			const chromeRect = chrome.getBoundingClientRect();
			const buttonRect = calendar.getBoundingClientRect();
			const style = getComputedStyle(chrome);
			return {
				label: node.querySelector('label')?.textContent?.trim() ?? '',
				chromeHeight: chromeRect.height,
				top: buttonRect.top - chromeRect.top - Number.parseFloat(style.borderTopWidth),
				bottom: chromeRect.bottom - buttonRect.bottom - Number.parseFloat(style.borderBottomWidth),
				right: chromeRect.right - buttonRect.right - Number.parseFloat(style.borderRightWidth),
			};
		}));
		expect(fields).toHaveLength(3);
		for (const field of fields) {
			const expectedInset = field.label.includes('lg') ? 5 : 4;
			const expectedHeight = field.label.includes('lg') ? 48 : field.label.includes('sm') ? 36 : 42;
			expect(Math.abs(field.top - expectedInset), field.label).toBeLessThanOrEqual(0.5);
			expect(Math.abs(field.bottom - expectedInset), field.label).toBeLessThanOrEqual(0.5);
			expect(Math.abs(field.right - expectedInset), field.label).toBeLessThanOrEqual(0.5);
			expect(field.chromeHeight, field.label).toBeCloseTo(expectedHeight, 0);
		}

		await visitStory(page, 'altum-components-formfield-datefield--with-clear');
		const gap = await page.locator('#storybook-root [data-field]').first().evaluate((node) => {
			const clear = [...node.querySelectorAll<HTMLButtonElement>('button')]
				.find((button) => button.getAttribute('aria-label') === 'Очистить');
			const calendar = [...node.querySelectorAll<HTMLButtonElement>('button')]
				.find((button) => button.getAttribute('aria-label') === 'Открыть календарь');
			if (!clear || !calendar) throw new Error('Кнопки очистки/календаря не найдены');
			return calendar.getBoundingClientRect().left - clear.getBoundingClientRect().right;
		});
		expect(gap).toBeCloseTo(4, 1);
	});

	test('FileList: прогресс лежит внутри карточки и не меняет высоту после загрузки', async ({page}) => {
		await visitStory(page, 'altum-components-filelist--playground');
		const items = await page.locator('#storybook-root [data-file-id]').evaluateAll((nodes) => nodes.map((node) => {
			const att = node.querySelector<HTMLElement>('[data-flat]');
			const progress = node.querySelector<HTMLElement>('[role="progressbar"]');
			const rect = node.getBoundingClientRect();
			const progressRect = progress?.getBoundingClientRect();
			const style = getComputedStyle(node);
			return {
				id: node.getAttribute('data-file-id'),
				status: node.getAttribute('data-status'),
				height: rect.height,
				overflow: style.overflow,
				background: style.backgroundColor,
				attachmentBackground: att ? getComputedStyle(att).backgroundColor : '',
				attachmentMargin: att ? getComputedStyle(att).marginBottom : '',
				progressBottom: progressRect ? rect.bottom - progressRect.bottom : null,
				progressHeight: progressRect?.height ?? null,
			};
		}));
		const uploading = items.find((item) => item.id === '2');
		const done = items.find((item) => item.id === '3');
		const idle = items.find((item) => item.id === '1');
		const error = items.find((item) => item.id === '4');
		if (!uploading || !done || !idle || !error) throw new Error('FileList items не найдены');
		expect(uploading.progressBottom).toBeLessThanOrEqual(0.5);
		expect(uploading.progressHeight).toBeCloseTo(3, 0);
		expect(uploading.overflow).toBe('hidden');
		expect(uploading.attachmentBackground).toBe('rgba(0, 0, 0, 0)');
		expect(uploading.attachmentMargin).toBe('0px');
		expect(error.background).not.toBe('rgba(0, 0, 0, 0)');
		expect(Math.abs(uploading.height - done.height)).toBeLessThanOrEqual(0.5);
		expect(Math.abs(uploading.height - idle.height)).toBeLessThanOrEqual(0.5);

		await visitStory(page, 'altum-components-filelist--mixed-preview');
		const thumb = await page.locator('#storybook-root [data-file-id] img').first().evaluate((node) => {
			const image = node.getBoundingClientRect();
			const row = node.closest<HTMLElement>('[data-file-id]')!;
			return {
				width: image.width,
				height: image.height,
				rowMinHeight: getComputedStyle(row.querySelector<HTMLElement>('[data-flat]')!).minHeight,
			};
		});
		expect(thumb).toEqual({
			width: 40,
			height: 40,
			rowMinHeight: '52px'
		});
	});

	test('Button и Item: шаг размеров и тихие surface-состояния', async ({page}) => {
		await visitStory(page, 'altum-components-button--sizes');
		const buttons = await page.locator('#storybook-root [class*="Button-module__btn"]').evaluateAll((nodes) => nodes.map((node) => {
			const style = getComputedStyle(node);
			return {
				text: node.textContent?.trim(),
				height: node.getBoundingClientRect().height,
				paddingInline: style.paddingLeft,
			};
		}));
		expect(buttons).toEqual([
			{
				text: 'Small',
				height: 32,
				paddingInline: '12px'
			},
			{
				text: 'Medium',
				height: 36,
				paddingInline: '16px'
			},
			{
				text: 'Large',
				height: 42,
				paddingInline: '20px'
			},
		]);

		await visitStory(page, 'altum-components-button--all-variants');
		await expect(page.getByRole('button', {name: 'Отмена'})).toHaveCSS('border-top-color', 'rgba(15, 23, 42, 0.09)');
		const ghost = page.getByRole('button', {name: 'Ghost'});
		await expect(ghost).toHaveCSS('color', 'rgb(62, 70, 80)');
		await ghost.hover();
		await expect.poll(() => ghost.evaluate((node) => getComputedStyle(node).color))
			.toBe('rgb(16, 24, 35)');

		await visitStory(page, 'altum-components-item--variants');
		const item = page.locator('#storybook-root [data-tone="neutral"][data-appearance="solid"][data-interactive]').first();
		const data = await item.evaluate((node) => {
			const description = node.querySelector<HTMLElement>('[class*="description"]');
			const media = node.querySelector<HTMLElement>('[data-media-variant="icon"]');
			if (!description || !media) throw new Error('Item solid content не найден');
			const canvas = document.createElement('canvas');
			canvas.width = 1;
			canvas.height = 1;
			const context = canvas.getContext('2d')!;
			const read = (layers: string[]) => {
				context.clearRect(0, 0, 1, 1);
				for (const layer of layers) {
					context.fillStyle = layer;
					context.fillRect(0, 0, 1, 1);
				}
				return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
			};
			const background = getComputedStyle(node).backgroundColor;
			return {
				background: read([background]),
				description: read([background, getComputedStyle(description).color]),
				text: getComputedStyle(node).color,
				media: getComputedStyle(media).color,
			};
		});
		const ratio = contrastRatio(
			{
				red: data.description[0],
				green: data.description[1],
				blue: data.description[2],
				alpha: 1
			},
			{
				red: data.background[0],
				green: data.background[1],
				blue: data.background[2],
				alpha: 1
			},
		);
		expect(ratio).toBeGreaterThanOrEqual(4.5);
		expect(data.media).toBe(data.text);

		const ghostItem = page.locator('#storybook-root [data-tone="neutral"][data-appearance="ghost"][data-interactive]').first();
		await expect(ghostItem).toHaveCSS('color', 'rgb(16, 24, 35)');
	});

	test('Chip / Tag: размеры, сохранение тона и hover выбранного split-чипа', async ({page}) => {
		await visitStory(page, 'altum-components-chip--sizes');
		const sizes = await page.locator('#storybook-root [class*="Chip-module__chip"]').evaluateAll((nodes) => (
			nodes.slice(0, 3).map((node) => node.getBoundingClientRect().height)
		));
		expect(sizes).toEqual([22, 26, 30]);

		await visitStory(page, 'altum-components-chip--variants');
		const tag = page.locator('#storybook-root [data-mode="tag"]').first();
		expect(await tag.evaluate((node) => node.getBoundingClientRect().height)).toBe(22);
		expect(await tag.evaluate((node) => Number.parseFloat(getComputedStyle(node).borderTopLeftRadius)))
			.toBeGreaterThan(100);

		await visitStory(page, 'altum-components-chip--active');
		for (const name of ['Избранное', 'Готово', 'Алерты']) {
			await page.getByRole('button', {name}).click();
		}
		const selected = await page.locator('#storybook-root [data-selected]').evaluateAll((nodes) => (
			nodes.map((node) => ({
				tone: node.getAttribute('data-tone'),
				background: getComputedStyle(node).backgroundColor,
			}))
		));
		expect(selected).toHaveLength(4);
		const brandBackground = selected.find((chip) => chip.tone === 'brand')?.background;
		expect(brandBackground).toBeTruthy();
		for (const chip of selected.filter((item) => item.tone !== 'brand')) {
			expect(chip.background, chip.tone ?? '').not.toBe(brandBackground);
		}
		expect(new Set(selected.map((chip) => chip.background)).size).toBe(4);

		await visitStory(page, 'altum-components-chip--playground&args=selected:true');
		const split = page.locator('#storybook-root [data-removable][data-selected]').first();
		const before = await split.evaluate((node) => getComputedStyle(node).borderTopColor);
		await split.hover();
		await expect.poll(() => split.evaluate((node) => getComputedStyle(node).borderTopColor))
			.not.toBe(before);
	});

	test('Calendar: выбранный день и края диапазона используют один brand-цвет', async ({page}) => {
		await visitStory(page, 'altum-components-calendar--playground');
		const single = await page.locator('[data-date][data-selected]').first().evaluate((node) => {
			const style = getComputedStyle(node);
			return {
				background: style.backgroundColor,
				color: style.color,
			};
		});
		await visitStory(page, 'altum-components-calendar--range');
		const range = await page.locator('[data-date]').evaluateAll((nodes) => {
			const pick = (date: string) => {
				const node = nodes.find((item) => item.getAttribute('data-date') === date);
				if (!node) return null;
				const style = getComputedStyle(node);
				return {
					background: style.backgroundColor,
					color: style.color,
				};
			};
			return {
				start: pick('2026-09-08'),
				middle: pick('2026-09-09'),
				end: pick('2026-09-12'),
			};
		});
		expect(range.start).toEqual(single);
		expect(range.end).toEqual(single);
		expect(range.middle?.background).not.toBe(single.background);
	});

	test('Attachment: компактная шкала min-height, padding и иконок', async ({page}) => {
		await visitStory(page, 'altum-components-attachment--sizes');
		const sizes = await page.locator('#storybook-root [data-variant="plain"]').evaluateAll((nodes) => (
			nodes.map((node) => {
				const style = getComputedStyle(node);
				return {
					size: node.getAttribute('data-size') ?? 'md',
					minHeight: style.minHeight,
					paddingTop: style.paddingTop,
					icon: style.getPropertyValue('--_icon'),
				};
			})
		));
		expect(sizes).toEqual([
			{
				size: 'md',
				minHeight: '48px',
				paddingTop: '8px',
				icon: '32px'
			},
			{
				size: 'sm',
				minHeight: '40px',
				paddingTop: '6px',
				icon: '28px'
			},
			{
				size: 'xs',
				minHeight: '32px',
				paddingTop: '4px',
				icon: '22px'
			},
		]);
	});

	test('DonutChart: hover не показывает перекрывающий bubble', async ({page}) => {
		await visitStory(page, 'altum-components-donutchart--with-center');
		await page.locator('#storybook-root [data-legend]').first().hover();
		await expect.poll(() => page.locator('#storybook-root [data-segment][data-active]').count()).toBe(1);
		expect(await page.locator('#storybook-root svg text').count()).toBe(0);
		const center = await page.locator('#storybook-root [class*="DonutChart-module__center--"]').innerText();
		expect(center).toContain('%');
	});

	test('Modal: геометрия поверхности, секций и крестика', async ({page}) => {
		await visitStory(page, 'altum-components-modal--playground');
		await page.getByRole('button', {name: 'Показать диалог'}).click();
		await expect(page.getByRole('dialog')).toBeVisible();
		await page.waitForTimeout(500);

		const modal = await page.evaluate(() => {
			const dialog = document.querySelector('dialog[open]');
			if (!dialog) throw new Error('Modal не открыт');
			const content = dialog.querySelector<HTMLElement>('[class*="modalContent"]')!;
			const header = dialog.querySelector<HTMLElement>('header')!;
			const body = dialog.querySelector<HTMLElement>('[class*="Modal-module__body"]')!;
			const footer = dialog.querySelector<HTMLElement>('footer')!;
			const close = dialog.querySelector<HTMLButtonElement>('button[aria-label="Закрыть"]')!;
			const title = dialog.querySelector<HTMLElement>('[class*="headerTitle"]')!;
			const read = (node: Element) => {
				const style = getComputedStyle(node);
				return {
					paddingTop: style.paddingTop,
					paddingRight: style.paddingRight,
					paddingBottom: style.paddingBottom,
					paddingLeft: style.paddingLeft,
					gap: style.rowGap,
					background: style.backgroundColor,
					borderTopColor: style.borderTopColor,
					borderBottomColor: style.borderBottomColor,
				};
			};
			const contentStyle = getComputedStyle(content);
			const closeStyle = getComputedStyle(close);
			const titleStyle = getComputedStyle(title);
			return {
				content: {
					border: contentStyle.borderTopColor,
					radius: contentStyle.borderTopLeftRadius,
				},
				header: read(header),
				body: read(body),
				footer: read(footer),
				close: {
					width: closeStyle.width,
					height: closeStyle.height,
					radius: closeStyle.borderTopLeftRadius,
					top: closeStyle.top,
					right: closeStyle.right,
				},
				title: {
					lineHeight: Number.parseFloat(titleStyle.lineHeight),
					fontSize: Number.parseFloat(titleStyle.fontSize),
				},
			};
		});

		expect(modal.content).toEqual({
			border: 'rgba(15, 23, 42, 0.055)',
			radius: '16px'
		});
		expect(modal.header).toMatchObject({
			paddingTop: '22px',
			paddingRight: '64px',
			paddingBottom: '12px',
			paddingLeft: '24px',
			background: 'rgba(0, 0, 0, 0)',
			borderBottomColor: 'rgba(0, 0, 0, 0)',
		});
		expect(modal.body).toMatchObject({
			paddingTop: '12px',
			paddingRight: '24px',
			paddingBottom: '20px',
			paddingLeft: '24px',
		});
		expect(modal.footer).toMatchObject({
			paddingTop: '12px',
			paddingRight: '24px',
			paddingBottom: '20px',
			paddingLeft: '24px',
			gap: '8px',
			background: 'rgba(0, 0, 0, 0)',
			borderTopColor: 'rgba(0, 0, 0, 0)',
		});
		expect(modal.close).toEqual({
			width: '32px',
			height: '32px',
			radius: '8px',
			top: '18px',
			right: '20px',
		});
		expect(modal.title.lineHeight / modal.title.fontSize).toBeCloseTo(1.25, 2);
	});

	test('Modal: hairline при скролле появляется без скачка высоты', async ({page}) => {
		await visitStory(page, 'altum-components-modal--sticky-sections');
		await page.getByRole('button', {name: 'Длинный контент'}).click();
		await expect(page.getByRole('dialog')).toBeVisible();
		await page.waitForTimeout(500);
		const read = () => page.evaluate(() => {
			const dialog = document.querySelector('dialog[open]');
			const header = dialog?.querySelector<HTMLElement>('header');
			const footer = dialog?.querySelector<HTMLElement>('footer');
			if (!dialog || !header || !footer) throw new Error('Modal sections не найдены');
			const headerStyle = getComputedStyle(header);
			const footerStyle = getComputedStyle(footer);
			return {
				headerHeight: header.getBoundingClientRect().height,
				footerHeight: footer.getBoundingClientRect().height,
				headerBorder: headerStyle.borderBottomColor,
				headerBackground: headerStyle.backgroundColor,
				footerBorder: footerStyle.borderTopColor,
				footerBackground: footerStyle.backgroundColor,
			};
		});
		const before = await read();
		await page.evaluate(() => {
			const dialog = document.querySelector('dialog[open]');
			const header = dialog?.querySelector('header');
			const root = header?.parentElement;
			if (!root) throw new Error('Layout root не найден');
			root.scrollTop = (root.scrollHeight - root.clientHeight) / 2;
		});
		await expect.poll(async () => (await read()).headerBorder).toBe('rgba(15, 23, 42, 0.055)');
		const after = await read();
		expect(after.headerHeight).toBeCloseTo(before.headerHeight, 2);
		expect(after.footerHeight).toBeCloseTo(before.footerHeight, 2);
		expect(after.headerBackground).toBe('rgb(255, 255, 255)');
		expect(after.footerBackground).toBe('rgb(255, 255, 255)');
		expect(after.footerBorder).toBe('rgba(15, 23, 42, 0.055)');
	});
});
