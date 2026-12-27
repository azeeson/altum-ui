import {test, expect} from '@playwright/test';
import {visitStory} from '../helpers/storybook';

test.describe('SwipeToAction', () => {
	test('рендерит контент свайп-строки', async ({page}) => {
		await visitStory(page, 'altum-mobile-swipetoaction--with-item');
		await expect(page.getByText('Уведомление')).toBeVisible();
	});
});

test.describe('PullToRefresh', () => {
	test('показывает список и счётчик обновлений', async ({page}) => {
		await visitStory(page, 'altum-mobile-pulltorefresh--playground');
		await expect(page.getByText(/Обновлений:\s*0/)).toBeVisible();
		await expect(page.getByText('Элемент 1', {exact: true})).toBeVisible();
	});
});

test.describe('Timeline', () => {
	test('переключает сворачиваемые детали', async ({page}) => {
		await visitStory(page, 'altum-components-timeline--collapsible-details');
		const toggle = page.locator('summary').first();
		await expect(toggle).toBeVisible();
		await toggle.click();
	});

	test('value подсвечивает текущий пункт', async ({page}) => {
		await visitStory(page, 'altum-components-timeline--current-value');
		const current = page.locator('[data-current]');
		await expect(current).toHaveCount(1);
		await expect(current).toContainText('Оплачен');
	});
});

test.describe('Item', () => {
	test('рендерит заголовок и действие', async ({page}) => {
		await visitStory(page, 'altum-components-item--playground');
		await expect(page.getByText('Настройки')).toBeVisible();
		await page.getByRole('button', {name: 'Открыть'}).click();
	});

	test('interactive=false игнорирует hover и click', async ({page}) => {
		await visitStory(page, 'altum-test-interaction--item-non-interactive');
		const item = page.getByTestId('non-interactive-item');
		const before = await item.evaluate((node) => ({
			bg: getComputedStyle(node).backgroundColor,
			cursor: getComputedStyle(node).cursor,
		}));
		await item.hover();
		await page.waitForTimeout(200);
		const after = await item.evaluate((node) => getComputedStyle(node).backgroundColor);
		expect(after).toBe(before.bg);
		expect(before.cursor).not.toBe('pointer');
		await item.click();
		await expect(page.getByTestId('item-clicks')).toHaveText('0');
	});
});

test.describe('Card', () => {
	test('рендерит контент карточки с hover', async ({page}) => {
		await visitStory(page, 'altum-components-card--hoverable-card');
		await expect(page.getByText('Интерактивная панель')).toBeVisible();
	});
});

test.describe('Bubble', () => {
	test('переключает реакцию', async ({page}) => {
		await visitStory(page, 'altum-components-bubble--with-reactions');
		const reaction = page.getByRole('button').filter({hasText: '👍'}).first();
		await expect(reaction).toBeVisible();
		await reaction.click();
	});
});

test.describe('Alert', () => {
	test('закрывается и может быть показан снова', async ({page}) => {
		await visitStory(page, 'altum-components-alert--dismissible');
		await expect(page.getByText('Можно закрыть')).toBeVisible();
		await page.getByRole('button', {name: /Закрыть|Close/i}).click();
		await expect(page.getByRole('button', {name: 'Показать снова'})).toBeVisible();
	});
});

test.describe('BarChart', () => {
	test('рендерит график', async ({page}) => {
		await visitStory(page, 'altum-components-barchart--playground');
		await expect(page.locator('svg').first()).toBeVisible();
	});
});

test.describe('LineChart', () => {
	test('рендерит график', async ({page}) => {
		await visitStory(page, 'altum-components-linechart--playground');
		await expect(page.locator('svg').first()).toBeVisible();
	});

	test('точка первой серии не перекрывается фоном второй', async ({page}) => {
		await visitStory(page, 'altum-components-linechart--dual-dataset');
		const point = page.locator('g[data-series="0"][data-index="4"] circle:nth-of-type(2)');
		const hit = await point.evaluate((node) => {
			const rect = node.getBoundingClientRect();
			const target = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2);
			return target === node;
		});
		expect(hit).toBe(true);
	});
});

test.describe('DonutChart', () => {
	test('рендерит график', async ({page}) => {
		await visitStory(page, 'altum-components-donutchart--playground');
		await expect(page.locator('svg').first()).toBeVisible();
	});
});
