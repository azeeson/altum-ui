import {test, expect} from '@playwright/test';
import {visitStory} from '../helpers/storybook';

/**
 * Кросс-браузерный smoke: панели на Popover API и модальные слои.
 * Полный набор behavior/visual остаётся в Chromium; здесь — только «не падает и открывается».
 */
test.describe('Browser smoke', () => {
	test('Select открывает listbox и выбирает опцию', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-select--playground');

		const trigger = page.getByRole('button', {name: /Город/i});
		await trigger.click();

		const listbox = page.getByRole('listbox');
		await expect(listbox).toBeVisible();

		await page.getByRole('option', {name: 'Казань'}).click();
		await expect(trigger).toContainText('Казань');
		await expect(listbox).toBeHidden();
	});

	test('Modal открывается и закрывается по Escape', async ({page}) => {
		await visitStory(page, 'altum-components-modal--playground');

		await page.getByRole('button', {name: /Показать диалог/i}).click();
		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();

		await page.keyboard.press('Escape');
		await expect(dialog).toBeHidden();
	});
});
