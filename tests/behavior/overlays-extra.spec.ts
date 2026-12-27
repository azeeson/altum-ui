import {test, expect} from '@playwright/test';
import {visitStory} from '../helpers/storybook';

test.describe('Popover', () => {
	test('открывается по клику на триггер и закрывается по Escape', async ({page}) => {
		await visitStory(page, 'altum-components-popover--playground');
		const trigger = page.getByRole('button', {name: /Открыть popover/i});
		await expect(trigger).toHaveAttribute('popovertarget', /.+/);
		await trigger.click();
		await expect(page.getByText('Описание или форма внутри всплывающей панели')).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(page.getByText('Описание или форма внутри всплывающей панели')).toBeHidden();
	});
});

test.describe('Menu', () => {
	test('открывает меню с иконки-триггера', async ({page}) => {
		await visitStory(page, 'altum-components-menu--playground');
		await page.getByRole('button', {name: /Меню действий/i}).click();
		await expect(page.getByRole('listbox').or(page.getByRole('menu'))).toBeVisible({timeout: 5000});
		await page.keyboard.press('Escape');
	});
});

test.describe('Menu context', () => {
	test('открывается по правому клику', async ({page}) => {
		await visitStory(page, 'altum-components-menu--context');
		const surface = page.getByText(/Правый клик/i);
		await expect(surface).toBeVisible();
		await surface.click({button: 'right'});
		await expect(page.getByRole('listbox').or(page.getByRole('menu'))).toBeVisible({timeout: 5000});
	});
});

test.describe('ConfirmDialog', () => {
	test('открывается с триггера и закрывается по отмене', async ({page}) => {
		await visitStory(page, 'altum-components-confirmdialog--playground');
		await page.getByRole('button', {name: /Удалить список/i}).click();
		await expect(page.getByRole('dialog')).toBeVisible();
		await page.getByRole('button', {name: /Отмена/i}).click();
		await expect(page.getByRole('dialog')).toBeHidden();
	});
});

test.describe('CommandPalette', () => {
	test('открывает палитру, выполняет команду и закрывается по Escape', async ({page}) => {
		await visitStory(page, 'altum-components-commandpalette--playground');
		await page.getByRole('button', {name: /Открыть палитру/i}).click();
		await expect(page.getByRole('dialog')).toBeVisible();
		await page.getByRole('option', {name: /Открыть файл/i}).click();
		await expect(page.getByText(/Последняя команда:\s*Открыть файл/)).toBeVisible();
		await page.getByRole('button', {name: /Открыть палитру/i}).click();
		await expect(page.getByRole('dialog')).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(page.getByRole('dialog')).toBeHidden({timeout: 3000});
	});

	test('при открытии переводит фокус в поле поиска и поддерживает навигацию с клавиатуры', async ({page}) => {
		await visitStory(page, 'altum-components-commandpalette--playground');
		await page.getByRole('button', {name: /Открыть палитру/i}).click();

		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();

		const search = dialog.getByRole('combobox');
		await expect(search).toBeFocused();

		await page.keyboard.press('ArrowDown');
		await expect(dialog.getByRole('option', {name: /Открыть файл/i})).toHaveAttribute('data-highlighted', '');

		await page.keyboard.press('ArrowDown');
		await expect(dialog.getByRole('option', {name: /Сохранить/i})).toHaveAttribute('data-highlighted', '');

		await page.keyboard.press('Enter');
		await expect(dialog).toBeHidden();
		await expect(page.getByText(/Последняя команда:\s*Сохранить/)).toBeVisible();

		// Повторное открытие снова фокусирует поле поиска
		await page.getByRole('button', {name: /Открыть палитру/i}).click();
		await expect(dialog).toBeVisible();
		await expect(search).toBeFocused();
	});

	test('при открытии с initial open={true} фокусирует поле поиска', async ({page}) => {
		await visitStory(page, 'altum-components-commandpalette--with-custom-placeholder');
		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();
		await expect(dialog.getByRole('combobox')).toBeFocused();
	});
});

test.describe('Tooltip', () => {
	test('показывается при наведении', async ({page}) => {
		await visitStory(page, 'altum-components-tooltip--playground');
		const trigger = page.getByRole('button', {name: 'Наведи на меня'});
		await trigger.hover();
		await expect(page.getByText('Полезная подсказка сверху')).toBeVisible();
		await expect(trigger).toHaveAttribute('aria-describedby', /.+/);
		await expect(page.locator('[data-arrow]')).toHaveCount(0);
	});
});

test.describe('Popconfirm', () => {
	test('подтверждает действие и закрывает панель', async ({page}) => {
		await visitStory(page, 'altum-components-popconfirm--playground');
		const trigger = page.getByRole('button', {name: 'Удалить'});
		await expect(trigger).toHaveAttribute('popovertarget', /.+/);
		await trigger.click();

		const dialog = page.getByRole('alertdialog', {name: 'Удалить файл?'});
		await expect(dialog).toBeVisible();
		await page.getByRole('button', {name: 'Подтвердить'}).click();
		await expect(page.getByTestId('popconfirm-result')).toHaveText('confirmed');
		await expect(dialog).toBeHidden();
	});

	test('отмена не вызывает onConfirm', async ({page}) => {
		await visitStory(page, 'altum-components-popconfirm--playground');
		const trigger = page.getByRole('button', {name: 'Удалить'});
		await trigger.click();
		await page.getByRole('button', {name: 'Отмена'}).click();
		await expect(page.getByTestId('popconfirm-result')).toHaveText('cancelled');
		await expect(page.getByRole('alertdialog')).toBeHidden();
	});

	test('кнопки действий стоят в ряд', async ({page}) => {
		await visitStory(page, 'altum-components-popconfirm--playground');
		await page.getByRole('button', {name: 'Удалить'}).click();
		const cancel = await page.getByRole('button', {name: 'Отмена'}).boundingBox();
		const confirm = await page.getByRole('button', {name: 'Подтвердить'}).boundingBox();
		expect(cancel).not.toBeNull();
		expect(confirm).not.toBeNull();
		expect(Math.abs(cancel!.y - confirm!.y)).toBeLessThanOrEqual(1);
		expect(confirm!.x).toBeGreaterThan(cancel!.x);
	});
});
