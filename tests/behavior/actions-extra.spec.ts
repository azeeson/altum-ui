import {test, expect} from '@playwright/test';
import {visitStory} from '../helpers/storybook';

test.describe('Button icon-only', () => {
	test('рендерит доступную кнопку-иконку', async ({page}) => {
		await visitStory(page, 'altum-components-button--icon-only');
		const button = page.getByRole('button', {name: 'Меню'});
		await expect(button).toBeVisible();
		await expect(button).toBeEnabled();
		await button.click();
	});
});

test.describe('ButtonGroup', () => {
	test('отдаёт сгруппированные иконки-действия', async ({page}) => {
		await visitStory(page, 'altum-components-buttongroup--playground');
		await expect(page.getByRole('button', {name: 'Вверх'})).toBeVisible();
		await page.getByRole('button', {name: 'Вниз'}).click();
	});
});

test.describe('Overflow', () => {
	test('открывает overflow-меню и выполняет скрытое действие', async ({page}) => {
		await visitStory(page, 'altum-components-overflow--visible-two');
		const more = page.getByRole('button', {name: /Ещё действия|More actions/i});
		await expect(more).toBeVisible();
		await more.click();
		await page.getByRole('option', {name: 'Поделиться'}).click();
		await expect(page.getByText(/Последнее действие:\s*Поделиться/)).toBeVisible();
	});

	test('открывает overflow-меню для скрытых элементов', async ({page}) => {
		await visitStory(page, 'altum-components-overflow--group-playground');
		const more = page.getByRole('button', {name: /Показать ещё|Show more/i});
		await expect(more).toBeVisible();
		await more.click();
		await expect(page.locator('[popover]:popover-open')).toBeVisible();
	});

	test('longPress принимает children как контент строки', async ({page}) => {
		await visitStory(page, 'altum-components-overflow--long-press');
		await expect(page.getByText('Отчёт за июль', {exact: true})).toBeVisible();
		await expect(page.getByText('Long-press → действия', {exact: true})).toBeVisible();
	});

	test('чипы в меню выстраиваются колонкой внутри панели', async ({page}) => {
		await visitStory(page, 'altum-components-overflow--group-playground');
		await page.locator('[data-overflow-trigger]').click();
		const stack = page.locator(':popover-open [class*="Overflow-module__menuStack"]');
		await expect(stack).toBeVisible();
		await expect(stack).toHaveCSS('flex-direction', 'column');
		const bounds = await stack.evaluate((node) => {
			const panel = node.closest(':popover-open');
			if (!panel) throw new Error('Overflow panel is missing');
			const panelRect = panel.getBoundingClientRect();
			const boxes = [...node.children].map((child) => child.getBoundingClientRect());
			return {
				oneColumn: boxes.every((box, index) => index === 0 || box.top >= boxes[index - 1].bottom - 1),
				inside: boxes.every((box) => box.right <= panelRect.right + 1),
			};
		});
		expect(bounds.oneColumn).toBe(true);
		expect(bounds.inside).toBe(true);
	});
});

test.describe('ActionSheetTrigger', () => {
	test('открывает overflow-действия с карточки-хоста', async ({page}) => {
		await visitStory(page, 'altum-components-actionsheettrigger--playground');
		await expect(page.getByText(/Зажмите карточку/i)).toBeVisible();
		await page.getByRole('button', {name: /Ещё действия|More actions/i}).click();
		await page.getByRole('option', {name: 'Дублировать'}).click();
		await expect(page.getByText(/Действие:\s*Дублировать/)).toBeVisible();
	});
});

test.describe('Link', () => {
	test('отдаёт навигационную ссылку', async ({page}) => {
		await visitStory(page, 'altum-components-link--playground');
		await expect(page.getByRole('link', {name: /Нажмите сюда/i})).toBeVisible();
	});

	test('as={RouterLink} пробрасывает to и ref', async ({page}) => {
		await visitStory(page, 'altum-components-link--polymorphic');
		const routerLink = page.getByRole('link', {name: /RouterLinkMock/});
		await expect(routerLink).toHaveAttribute('href', '/docs');
		await expect(page.getByRole('button', {name: 'Кнопка с семантикой ссылки'})).toBeVisible();
	});
});

test.describe('SkipLink', () => {
	test('появляется при фокусе с клавиатуры', async ({page}) => {
		await visitStory(page, 'altum-utilities-skiplink--playground');
		await page.keyboard.press('Tab');
		await expect(page.getByRole('link', {name: /основному содержимому/i})).toBeVisible();
	});
});

test.describe('Steps', () => {
	test('переходит к следующему шагу', async ({page}) => {
		await visitStory(page, 'altum-components-steps--interactive');
		await page.getByRole('button', {name: 'Далее'}).click();
		await expect(page.getByRole('button', {name: 'Загрузка документов'})).toBeVisible();
	});
});
