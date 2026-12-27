import type {Locator} from '@playwright/test';
import {test, expect} from '@playwright/test';
import {visitStory} from '../helpers/storybook';

async function expectFilterWithoutFrame(dialog: Locator): Promise<void> {
	const search = dialog.getByRole('combobox').first();
	await expect(search).toBeVisible();
	const chrome = search.locator('xpath=ancestor::*[@data-field-chrome][1]');
	const geometry = await chrome.evaluate((node) => {
		const style = getComputedStyle(node);
		return {
			top: style.borderTopWidth,
			left: style.borderLeftWidth,
			right: style.borderRightWidth,
			radius: style.borderRadius,
			shadow: style.boxShadow,
		};
	});
	expect(geometry).toEqual({
		top: '0px',
		left: '0px',
		right: '0px',
		radius: '0px',
		shadow: 'none',
	});
	await expect(dialog.getByRole('combobox').first()).toBeFocused();
}

test.describe('CommandPalette: фильтр без внешней рамки', () => {
	test('открытие кликом: field chrome без рамки, активный пункт получает highlight', async ({page}) => {
		await visitStory(page, 'altum-components-commandpalette--playground');
		await page.getByRole('button', {name: /Открыть палитру/i}).click();
		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();
		await expectFilterWithoutFrame(dialog);
		await page.keyboard.press('ArrowDown');
		await expect(dialog.getByRole('option', {name: /Открыть файл/i})).toHaveAttribute('data-highlighted', '');
	});

	test('открытие платформенным ⌘K/Ctrl+K: тот же безрамочный фильтр', async ({page}) => {
		await visitStory(page, 'altum-examples-frequently-used--real-usage-matrix');
		const apple = await page.evaluate(() => /Mac|iPhone|iPad/.test(navigator.platform));
		await page.keyboard.press(apple ? 'Meta+k' : 'Control+k');
		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();
		await expectFilterWithoutFrame(dialog);
		await page.keyboard.press('ArrowDown');
		await expect(dialog.locator('[role="option"][data-highlighted]')).toHaveCount(1);
	});
});
