import {test, expect} from '@playwright/test';
import {visitStory} from '../helpers/storybook';

test.describe('Item — stacking', () => {
	test('hover-состояние лежит в фоне и не перекрывает контент', async ({page}) => {
		await visitStory(page, 'altum-components-item--variants');
		for (const appearance of [
			'ghost',
			'outline',
			'soft',
			'solid'
		]) {
			const item = page.locator(`#storybook-root [data-appearance="${appearance}"][data-interactive]`).first();
			await expect(item).toBeVisible();
			const layout = await item.evaluate((node) => ({
				isolation: getComputedStyle(node).isolation,
				afterContent: getComputedStyle(node, '::after').content,
			}));
			expect(layout).toEqual({
				isolation: 'isolate',
				afterContent: 'none',
			});
		}

		const item = page.locator('#storybook-root [data-tone="brand"][data-appearance="soft"][data-interactive]').first();
		await expect(item).toBeVisible();
		const before = await item.evaluate((node) => getComputedStyle(node).backgroundImage);
		await item.hover();
		await expect.poll(async () => item.evaluate((node) => getComputedStyle(node).backgroundImage)).not.toBe(before);

		const title = item.getByText(/brand-soft:/).first();
		const box = await title.boundingBox();
		expect(box).not.toBeNull();
		const hit = await page.evaluate(({x, y}) => {
			const node = document.elementFromPoint(x, y);
			return node ? {
				text: node.textContent ?? '',
				inItem: Boolean(node.closest('[data-interactive]')),
			} : null;
		}, {
			x: box!.x + box!.width / 2,
			y: box!.y + box!.height / 2,
		});
		expect(hit).not.toBeNull();
		expect(hit!.text).toContain('brand-soft:');
		expect(hit!.inItem).toBe(true);
	});

	test('selected outline получает акцентную рамку', async ({page}) => {
		await visitStory(page, 'altum-components-item--variants');
		const item = page.locator('#storybook-root [data-appearance="outline"][data-interactive]').first();
		const before = await item.evaluate((node) => getComputedStyle(node).borderColor);
		await item.evaluate((node) => node.setAttribute('data-selected', ''));
		await expect.poll(async () => item.evaluate((node) => getComputedStyle(node).borderColor))
			.not.toBe(before);
	});
});

test.describe('Attachment — stacking', () => {
	test('файл получает plain, preview разводит слои 0 → 1 → 2 → 3', async ({page}) => {
		await visitStory(page, 'altum-components-attachment--playground');
		const file = page.locator('#storybook-root [data-variant="plain"]').first();
		await expect(file).toHaveAttribute('data-variant', 'plain');
		expect(await file.evaluate((node) => getComputedStyle(node).isolation)).toBe('isolate');

		await visitStory(page, 'altum-components-attachment--preview');
		const previews = page.locator('#storybook-root [data-variant="preview"]');
		const idle = previews.first();
		const uploading = previews.nth(1);
		const zIndex = async (root: typeof idle, className: string) => Number(
			await root.locator(`[class*="PreviewTile-module__${className}"]`).first()
				.evaluate((node) => getComputedStyle(node).zIndex),
		);

		expect(await zIndex(idle, 'media')).toBe(0);
		expect(await zIndex(idle, 'body')).toBe(2);
		expect(await zIndex(idle, 'actions')).toBe(3);
		expect(await zIndex(uploading, 'uploadOverlay')).toBe(1);
	});
});

test.describe('Avatar — stacking', () => {
	test('фото со статусом сохраняет скругление и слой индикатора', async ({page}) => {
		await visitStory(page, 'altum-components-avatar--all-variants');
		const avatar = page.locator('#storybook-root [class*="Avatar-module__avatar"]')
			.filter({has: page.locator('img')})
			.first();
		await expect(avatar).toBeVisible();
		await avatar.evaluate((node) => node.setAttribute('data-status', 'online'));

		const styles = await avatar.evaluate((node) => {
			const photo = node.querySelector('img');
			return {
				overflow: getComputedStyle(node).overflow,
				photoRadius: photo ? getComputedStyle(photo).borderRadius : null,
				statusZ: getComputedStyle(node, '::after').zIndex,
			};
		});
		expect(styles).toEqual({
			overflow: 'visible',
			photoRadius: '50%',
			statusZ: '1',
		});
	});
});

const ISOLATION_CASES = [
	{
		name: 'Card',
		story: 'altum-components-card--hoverable-card',
		selector: '[class*="Card-module__card"]',
	},
	{
		name: 'Card loading',
		story: 'altum-components-card--loading',
		selector: '[class*="Card-module__card"]',
	},
	{
		name: 'Steps',
		story: 'altum-components-steps--playground',
		selector: '[class*="Steps-module__stepItem"]',
	},
	{
		name: 'UploadZone',
		story: 'altum-components-uploadzone--playground',
		selector: '[class*="UploadZone-module__container"]',
	},
	{
		name: 'SegmentedControl',
		story: 'altum-components-segmentedcontrol--playground',
		selector: '[class*="SegmentedControl-module__track"]',
	},
	{
		name: 'ColorSwatchGroup',
		story: 'altum-components-colorswatchgroup--playground',
		selector: '[class*="ColorSwatchGroup-module__swatch"]',
	},
	{
		name: 'TextField',
		story: 'altum-components-formfield-textfield--playground',
		selector: '[class*="fieldChrome-module__controlSlot"]',
	},
] as const;

test.describe('stacking-контексты изолированы', () => {
	for (const {name, story, selector} of ISOLATION_CASES) {
		test(name, async ({page}) => {
			await visitStory(page, story);
			const root = page.locator(`#storybook-root ${selector}`).first();
			await expect(root).toBeVisible();
			expect(await root.evaluate((node) => getComputedStyle(node).isolation)).toBe('isolate');
		});
	}
});
