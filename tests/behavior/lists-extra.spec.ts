import type {Locator} from '@playwright/test';
import {test, expect} from '@playwright/test';
import {visitStory} from '../helpers/storybook';

test.describe('Listbox', () => {
	test('выбирает опцию', async ({page}) => {
		await visitStory(page, 'altum-components-listbox--single');
		await page.getByRole('option', {name: 'Дизайн'}).click();
		await expect(page.getByRole('option', {name: 'Дизайн'})).toHaveAttribute('aria-selected', 'true');
	});
});

test.describe('ActionList', () => {
	test('активирует элемент', async ({page}) => {
		await visitStory(page, 'altum-components-actionlist--playground');
		await page.getByRole('option', {name: /Входящие/i}).click();
		await expect(page.getByText('Выбрано: Входящие')).toBeVisible();
	});

	test('первый пункт без подсветки до наведения', async ({page}) => {
		await visitStory(page, 'altum-components-actionlist--with-static-list');
		await expect(page.getByRole('listbox')).not.toHaveAttribute('aria-activedescendant');
	});

	test('уход указателя не возвращает подсветку на первый пункт', async ({page}) => {
		await visitStory(page, 'altum-components-actionlist--playground');
		const combobox = page.getByRole('combobox', {name: /Фильтр команд/i});
		const option = page.getByRole('option', {name: /Сегодня/i});
		await option.hover();
		await expect(option).toHaveAttribute('data-highlighted', '');
		await expect(combobox).toHaveAttribute('aria-activedescendant', /.+/);
		await page.mouse.move(0, 0);
		await expect(option).not.toHaveAttribute('data-highlighted');
		await expect(combobox).not.toHaveAttribute('aria-activedescendant');
	});

	test('стрелка вниз подсвечивает первый пункт', async ({page}) => {
		await visitStory(page, 'altum-components-actionlist--playground');
		const combobox = page.getByRole('combobox', {name: /Фильтр команд/i});
		const firstOption = page.getByRole('option', {name: /Входящие/i});
		await combobox.focus();
		await page.keyboard.press('ArrowDown');
		await expect(combobox).toHaveAttribute('aria-activedescendant', /.+/);
		await expect(firstOption).toHaveAttribute('data-highlighted', '');
	});
});

test.describe('Pagination', () => {
	test('переходит на следующую страницу', async ({page}) => {
		await visitStory(page, 'altum-components-pagination--playground');
		await page.getByRole('button', {name: /Следующая страница|Next page/i}).click();
		await expect(page.getByRole('button', {name: /Страница 2|Page 2/i})).toHaveAttribute('aria-current', 'page');
	});
});

test.describe('Table', () => {
	const wideStories = [
		{
			id: 'altum-components-table--activity-runs',
			label: 'Workflow runs',
			minWidth: 1690,
		},
		{
			id: 'altum-components-table--workflows',
			label: 'Workflows',
			minWidth: 1600,
		},
	] as const;

	async function scrollHorizontally(frame: Locator, fraction: number) {
		await frame.evaluate((node, nextFraction) => {
			node.scrollLeft = (node.scrollWidth - node.clientWidth) * nextFraction;
			node.dispatchEvent(new Event('scroll'));
		}, fraction);
	}

	test('переключает выбор строки', async ({page}) => {
		await visitStory(page, 'altum-components-table--playground');
		const checkbox = page.getByRole('checkbox', {name: /Выбрать строку 1/});
		await page.locator('label').filter({has: checkbox}).click();
		await expect(checkbox).toBeChecked();
	});

	test('футер с пагинацией переключает page и строки', async ({page}) => {
		await visitStory(page, 'altum-components-table--with-pagination');
		await expect(page.getByText('Заказ #1000', {exact: true})).toBeVisible();
		await page.getByRole('button', {name: /Следующая страница|Next page/i}).click();
		await expect(page.getByText('Заказ #1005', {exact: true})).toBeVisible();
		await expect(page.getByRole('button', {name: /Страница 2|Page 2/i})).toHaveAttribute('aria-current', 'page');
	});

	test('375px: внутренний scroll меняет left/right edges без page overflow и высоких sticky layers', async ({page}) => {
		await page.setViewportSize({
			width: 375,
			height: 812
		});
		await visitStory(page, 'altum-components-table--sticky-columns');
		const frame = page.locator('#storybook-root table').locator('..');
		await expect(frame).toHaveAttribute('data-scrolled-right', '');
		await expect(frame).not.toHaveAttribute('data-scrolled-left');
		expect(await frame.evaluate((node) => node.scrollWidth > node.clientWidth)).toBe(true);
		expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
		await frame.evaluate((node) => {
			node.scrollLeft = 100;
			node.dispatchEvent(new Event('scroll'));
		});
		await expect(frame).toHaveAttribute('data-scrolled-left', '');
		await expect(frame).toHaveAttribute('data-scrolled-right', '');
		await frame.evaluate((node) => {
			node.scrollLeft = node.scrollWidth;
			node.dispatchEvent(new Event('scroll'));
		});
		await expect(frame).toHaveAttribute('data-scrolled-left', '');
		await expect(frame).not.toHaveAttribute('data-scrolled-right');
		const layers = await page.locator('th, td').evaluateAll((nodes) => nodes.map((node) => Number(getComputedStyle(node).zIndex)).filter(Number.isFinite));
		expect(Math.max(...layers)).toBeLessThanOrEqual(2);
	});

	test('без overflow оба scroll indicators отсутствуют', async ({page}) => {
		await page.setViewportSize({
			width: 1440,
			height: 900
		});
		await visitStory(page, 'altum-components-table--playground');
		const frame = page.locator('#storybook-root table').locator('..');
		expect(await frame.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true);
		await expect(frame).not.toHaveAttribute('data-scrolled-left');
		await expect(frame).not.toHaveAttribute('data-scrolled-right');
	});

	test('колесо над таблицей без overflow прокручивает страницу', async ({page}) => {
		await visitStory(page, 'altum-components-table--playground');
		await page.evaluate(() => {
			const spacer = document.createElement('div');
			spacer.style.height = '2000px';
			document.querySelector('#storybook-root')?.append(spacer);
		});
		const frame = page.locator('#storybook-root table').locator('..');
		const box = await frame.boundingBox();
		expect(box).not.toBeNull();
		if (!box) return;
		await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		await page.mouse.wheel(0, 300);
		await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
	});

	test('Sticky Header прокручивает внешний контейнер колесом над таблицей', async ({page}) => {
		await visitStory(page, 'altum-components-table--sticky-header');
		const frame = page.locator('#storybook-root table').locator('..');
		const wrapper = page.locator('#storybook-root [style*="max-height: 240px"]');
		const box = await frame.boundingBox();
		expect(box).not.toBeNull();
		if (!box) return;
		await page.mouse.move(box.x + box.width / 2, box.y + 100);
		await page.mouse.wheel(0, 200);
		await expect.poll(() => wrapper.evaluate((node) => node.scrollTop)).toBeGreaterThan(0);
	});

	test.describe('393px и coarse pointer', () => {
		test.use({
			hasTouch: true,
			isMobile: true,
			viewport: {
				width: 393,
				height: 852,
			},
		});

		for (const story of wideStories) {
			test(`${story.label}: internal scroll, touch hint и keyboard`, async ({page}) => {
				await visitStory(page, story.id);
				const frame = page.getByRole('region', {
					name: story.label,
					exact: true,
				});
				const table = page.getByRole('table', {
					name: story.label,
					exact: true,
				});

				expect(await page.evaluate(() => (
					document.documentElement.scrollWidth <= document.documentElement.clientWidth
				))).toBe(true);
				expect(await frame.evaluate((node) => node.scrollWidth > node.clientWidth)).toBe(true);
				const minWidth = await table.evaluate((node) => Number.parseFloat(getComputedStyle(node).minWidth));
				expect(minWidth).toBeGreaterThanOrEqual(story.minWidth - 8);
				expect(minWidth).toBeLessThanOrEqual(story.minWidth + 8);

				await expect(frame).toHaveAttribute('data-overflow', '');
				await expect(frame).toHaveAttribute('data-scrolled-right', '');
				await expect(frame).not.toHaveAttribute('data-scrolled-left');
				await expect(frame).toHaveAttribute('tabindex', '0');
				const hintId = await frame.getAttribute('aria-describedby');
				expect(hintId).toBeTruthy();
				const hint = page.locator(`[id="${hintId}"]`);
				await expect(hint).toContainText('Прокрутите таблицу по горизонтали');
				await expect(hint).toBeVisible();
				await expect(hint).toHaveCSS('position', 'static');

				await frame.focus();
				await page.keyboard.press('ArrowRight');
				await expect.poll(() => frame.evaluate((node) => node.scrollLeft)).toBeGreaterThan(0);

				await scrollHorizontally(frame, 0.5);
				await expect(frame).toHaveAttribute('data-scrolled-left', '');
				await expect(frame).toHaveAttribute('data-scrolled-right', '');
				await scrollHorizontally(frame, 1);
				await expect(frame).toHaveAttribute('data-scrolled-left', '');
				await expect(frame).not.toHaveAttribute('data-scrolled-right');
				expect(await page.evaluate(() => (
					document.documentElement.scrollWidth <= document.documentElement.clientWidth
				))).toBe(true);
			});
		}
	});

	for (const story of wideStories) {
		test(`1280px ${story.label}: без page overflow и постоянных декоративных бликов`, async ({page}) => {
			await page.setViewportSize({
				width: 1280,
				height: 800,
			});
			await visitStory(page, story.id);
			const frame = page.getByRole('region', {
				name: story.label,
				exact: true,
			});
			const leftEdge = page.locator('th[data-sticky-edge="left"]').first();
			const rightEdge = page.locator('th[data-sticky-edge="right"]').first();

			expect(await page.evaluate(() => (
				document.documentElement.scrollWidth <= document.documentElement.clientWidth
			))).toBe(true);
			expect(await frame.evaluate((node) => node.scrollWidth > node.clientWidth)).toBe(true);
			await expect(frame).toHaveAttribute('data-overflow', '');
			await expect(frame).toHaveAttribute('tabindex', '0');
			await expect(leftEdge).toHaveCSS('position', 'sticky');
			await expect(rightEdge).toHaveCSS('position', 'sticky');
			const layers = await page.locator('th, td').evaluateAll((nodes) => nodes
				.map((node) => Number(getComputedStyle(node).zIndex))
				.filter(Number.isFinite));
			expect(Math.max(...layers)).toBeLessThanOrEqual(2);

			const hintId = await frame.getAttribute('aria-describedby');
			expect(hintId).toBeTruthy();
			const hint = page.locator(`[id="${hintId}"]`);
			await expect(hint).toHaveCSS('position', 'absolute');
			await expect(hint).toHaveCSS('overflow', 'hidden');
			const hintBox = await hint.boundingBox();
			expect(hintBox?.width).toBe(1);
			expect(hintBox?.height).toBe(1);

			await expect(frame).toHaveCSS('box-shadow', 'none');
			expect(await frame.evaluate((node) => [node, ...node.querySelectorAll('th, td')]
				.every((item) => getComputedStyle(item).backgroundImage === 'none'))).toBe(true);
			await expect(leftEdge).toHaveCSS('box-shadow', 'none');
			await expect(rightEdge).not.toHaveCSS('box-shadow', 'none');

			await frame.focus();
			await page.keyboard.press('ArrowRight');
			await expect.poll(() => frame.evaluate((node) => node.scrollLeft)).toBeGreaterThan(0);
			await scrollHorizontally(frame, 0.5);
			await expect(leftEdge).not.toHaveCSS('box-shadow', 'none');
			await expect(rightEdge).not.toHaveCSS('box-shadow', 'none');
			expect(await frame.evaluate((node) => getComputedStyle(node).boxShadow)).toContain('0px 0px 0px 3px');
			await scrollHorizontally(frame, 1);
			await expect(leftEdge).not.toHaveCSS('box-shadow', 'none');
			await expect(rightEdge).toHaveCSS('box-shadow', 'none');
			expect(await frame.evaluate((node) => getComputedStyle(node).boxShadow)).toContain('0px 0px 0px 3px');
		});
	}

	test('1280px: virtualization сохраняет окно строк и прокрутку к последней записи', async ({page}) => {
		await page.setViewportSize({
			width: 1280,
			height: 800,
		});
		await visitStory(page, 'altum-components-table--virtualized');
		const frame = page.locator('#storybook-root table').locator('..');
		await expect(page.getByText('Заказ #2000', {exact: true})).toBeVisible();
		expect(await frame.evaluate((node) => node.scrollHeight > node.clientHeight)).toBe(true);
		expect(await page.locator('tbody tr[data-row-key]').count()).toBeLessThan(50);

		await frame.evaluate((node) => {
			node.scrollTop = node.scrollHeight;
			node.dispatchEvent(new Event('scroll'));
		});
		await expect(page.getByText('Заказ #2999', {exact: true})).toBeVisible();
		expect(await page.locator('tbody tr[data-row-key]').count()).toBeLessThan(50);
		expect(await page.evaluate(() => (
			document.documentElement.scrollWidth <= document.documentElement.clientWidth
		))).toBe(true);
	});
});

test.describe('VirtualList', () => {
	test('прокручивает к далёкому индексу', async ({page}) => {
		await visitStory(page, 'altum-components-virtuallist--playground');
		await page.getByRole('button', {name: /элементу 501/i}).click();
		await expect(page.getByText('Элемент 501')).toBeVisible({timeout: 5000});
	});
});
