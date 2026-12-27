import type {Locator, Page} from '@playwright/test';
import {test, expect} from '@playwright/test';
import {visitStory} from '../helpers/storybook';

async function tabTo(page: Page, target: Locator, limit = 30): Promise<void> {
	for (let index = 0; index < limit; index += 1) {
		await page.keyboard.press('Tab');
		if (await target.evaluate((node) => node === document.activeElement)) return;
	}
	throw new Error('Цель не получила фокус по Tab');
}

async function fieldShadow(page: Page): Promise<string> {
	return page.locator('#storybook-root [data-field-chrome]').first()
		.evaluate((node) => getComputedStyle(node).boxShadow);
}

function providerRoot(page: Page): Locator {
	return page.locator('#storybook-root')
		.locator('xpath=ancestor::*[@data-focus-modality][1]');
}

test.describe('Двухрежимный фокус полей', () => {
	const story = 'altum-components-formfield-textfield--playground';

	test('pointer: клик мышкой даёт спокойное кольцо и режим pointer', async ({page}) => {
		await visitStory(page, story);
		const input = page.locator('#storybook-root [data-field] input').first();
		await input.click();
		await expect(input).toBeFocused();
		await expect(page.locator('html')).toHaveAttribute('data-focus-modality', 'pointer');
		await expect(providerRoot(page)).toHaveAttribute('data-focus-modality', 'pointer');

		await expect.poll(async () => {
			const shadow = await fieldShadow(page);
			return shadow.includes('rgb(85, 99, 119) 0px 0px 0px 1px');
		}).toBe(true);
		const shadow = await fieldShadow(page);
		expect(shadow).toContain('rgb(85, 99, 119) 0px 0px 0px 1px');
		expect(shadow).not.toContain('0px 0px 0px 3px');
	});

	test('keyboard: Tab даёт двойное кольцо 1px gap + 3px outer', async ({page}) => {
		await visitStory(page, story);
		const input = page.locator('#storybook-root [data-field] input').first();
		await tabTo(page, input);
		await expect(input).toBeFocused();
		await expect(page.locator('html')).toHaveAttribute('data-focus-modality', 'keyboard');
		await expect(providerRoot(page)).toHaveAttribute('data-focus-modality', 'keyboard');

		await expect.poll(() => fieldShadow(page)).toContain('0px 0px 0px 3px');
		const shadow = await fieldShadow(page);
		expect(shadow).toContain('rgb(249, 250, 252) 0px 0px 0px 1px');
		expect(shadow).toContain('rgb(85, 99, 119) 0px 0px 0px 3px');
	});
});

test.describe('Button', () => {
	test('состояния disabled и loading не активируются', async ({page}) => {
		await visitStory(page, 'altum-components-button--all-variants');
		await expect(page.getByRole('button', {name: 'Заблокировано'})).toBeDisabled();
		await expect(page.getByRole('button', {name: /Сохранение/i})).toHaveAttribute('aria-busy', 'true');
	});

	test('ghost без рамки, primary сохраняет branded-заливку', async ({page}) => {
		await visitStory(page, 'altum-components-button--all-variants');
		await expect(page.getByRole('button', {name: 'Ghost'})).toHaveCSS('border-color', 'rgba(0, 0, 0, 0)');
		await expect(page.getByRole('button', {name: 'Продолжить'})).toHaveCSS('background-color', 'rgb(71, 85, 105)');
		await expect(page.getByRole('button', {name: 'Заблокировано'})).toHaveCSS('border-top-width', '0px');
	});

	test('отдаёт недоступную кнопку и ссылку', async ({page}) => {
		await visitStory(page, 'altum-components-button--as-link');
		await expect(page.getByRole('button', {name: 'Действие'})).toBeEnabled();
		await expect(page.getByRole('button', {name: 'Недоступно'})).toBeDisabled();
		await expect(page.getByRole('link', {name: 'Ссылка'})).toHaveAttribute('href', '#base-link');
	});

	test('FieldGroup сохраняет steel-заливку и контрастный текст primary', async ({page}) => {
		await visitStory(page, 'altum-components-fieldgroup--full-width');
		const button = page.getByRole('button', {name: 'Найти'});
		await expect(button).toHaveCSS('background-color', 'rgb(71, 85, 105)');
		await expect(button).toHaveCSS('color', 'rgb(255, 255, 255)');
	});
});

test.describe('Chip', () => {
	test('dark: заливки статусных вариантов — мягкий tint', async ({page}) => {
		await page.goto('/iframe.html?id=altum-components-chip--variants&viewMode=story&globals=theme:dark');
		await page.waitForSelector('[data-tone="success"]');
		const reference = {
			success: [28, 41, 40],
			info: [31, 39, 50],
			warning: [42, 40, 34],
			danger: [43, 34, 39],
		};
		for (const [tone, expected] of Object.entries(reference)) {
			const actual = await page
				.locator(`[data-tone="${tone}"]`)
				.first()
				.evaluate((node) => {
					const canvas = document.createElement('canvas');
					canvas.width = 1;
					canvas.height = 1;
					const context = canvas.getContext('2d');
					if (!context) throw new Error('Canvas 2D is unavailable');
					context.fillStyle = 'rgb(20, 22, 26)';
					context.fillRect(0, 0, 1, 1);
					context.fillStyle = getComputedStyle(node).backgroundColor;
					context.fillRect(0, 0, 1, 1);
					return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
				});
			expect(actual).toHaveLength(3);
			actual.forEach((value, index) => expect(Math.abs(value - expected[index])).toBeLessThanOrEqual(3));
		}
	});

	test('удаляет чип', async ({page}) => {
		await visitStory(page, 'altum-components-chip--removable');
		await expect(page.getByText('React')).toBeVisible();
		await page.getByRole('button', {name: /Удалить React/i}).click();
		await expect(page.getByText('React')).toHaveCount(0);
	});

	test('текст не обрезается по высоте в sm / md / lg', async ({page}) => {
		await visitStory(page, 'altum-components-chip--sizes');
		const geometry = await page.locator('#storybook-root [class*="Chip-module__chip"]').evaluateAll((nodes) => (
			nodes.map((node) => {
				const label = node.querySelector<HTMLElement>('[class*="label"]');
				if (!label) throw new Error('Chip label не найден');
				const range = document.createRange();
				range.selectNodeContents(label);
				const text = range.getBoundingClientRect();
				const box = label.getBoundingClientRect();
				return {
					labelTop: text.top - box.top,
					labelBottom: box.bottom - text.bottom,
					lineHeight: Number.parseFloat(getComputedStyle(label).lineHeight),
					fontSize: Number.parseFloat(getComputedStyle(label).fontSize),
				};
			})
		));
		expect(geometry.length).toBeGreaterThan(0);
		for (const item of geometry) {
			expect(item.labelTop).toBeGreaterThanOrEqual(-0.5);
			expect(item.labelBottom).toBeGreaterThanOrEqual(-0.5);
			expect(item.lineHeight / item.fontSize).toBeGreaterThanOrEqual(1.25);
		}
	});

	test('tag имеет pill-форму, а удаление — прямоугольную зону на высоту чипа', async ({page}) => {
		await visitStory(page, 'altum-components-chip--removable');
		for (const label of ['Удалить React', 'Удалить Tag']) {
			const remove = page.getByRole('button', {name: label});
			const geometry = await remove.evaluate((node) => {
				const chip = node.closest('[data-removable]');
				if (!chip) throw new Error('Chip remove button is detached');
				const chipRect = chip.getBoundingClientRect();
				const removeRect = node.getBoundingClientRect();
				const style = getComputedStyle(node);
				return {
					chipHeight: chipRect.height,
					removeHeight: removeRect.height,
					radius: style.borderTopLeftRadius,
					separator: style.borderInlineStartWidth,
				};
			});
			expect(geometry.removeHeight).toBe(geometry.chipHeight - 2);
			expect(geometry.radius).toBe('0px');
			expect(geometry.separator).toBe('0px');
			await expect(remove.locator('svg')).toHaveAttribute('aria-hidden', 'true');
		}
		const tagRadius = await page.locator('[data-mode="tag"][data-removable]').evaluate((node) => (
			parseFloat(getComputedStyle(node).borderTopLeftRadius)
		));
		expect(tagRadius).toBeGreaterThan(6);
	});

	test('real pointer active меняет background, включая selected toggle', async ({page}) => {
		await visitStory(page, 'altum-components-chip--clickable');
		const chip = page.getByRole('button', {name: 'Активные'});
		const normal = await chip.evaluate((node) => getComputedStyle(node).backgroundImage);
		const box = await chip.boundingBox();
		expect(box).not.toBeNull();
		await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
		await page.mouse.down();
		await page.waitForTimeout(200);
		const pressed = await chip.evaluate((node) => getComputedStyle(node).backgroundImage);
		expect(pressed).not.toBe(normal);
		await page.mouse.up();

		await visitStory(page, 'altum-examples-variants--buttons');
		const selectedChips = page.locator('[data-selected][data-interactive]');
		await expect(selectedChips).toHaveCount(7);
		for (const selected of await selectedChips.all()) {
			await expect(selected).toHaveAttribute('aria-pressed', 'true');
			await selected.scrollIntoViewIfNeeded();
			const selectedRest = await selected.evaluate((node) => getComputedStyle(node).backgroundImage);
			const selectedBox = await selected.boundingBox();
			await page.mouse.move(selectedBox!.x + selectedBox!.width / 2, selectedBox!.y + selectedBox!.height / 2);
			await page.mouse.down();
			await page.waitForTimeout(200);
			const selectedPressed = await selected.evaluate((node) => getComputedStyle(node).backgroundImage);
			expect(selectedPressed).not.toBe(selectedRest);
			await page.mouse.up();
		}
	});

	test('Variants forced focus повторяет реальное двойное кольцо Chip', async ({page}) => {
		await visitStory(page, 'altum-examples-variants--buttons');
		const forced = page.locator('[data-force-state="focus"][data-interactive][data-tone="brand"][data-appearance="soft"]').first();
		const forcedFocus = await forced.evaluate((node) => getComputedStyle(node).boxShadow);
		await expect(forced).toHaveCSS('outline-style', 'none');

		await visitStory(page, 'altum-components-chip--clickable');
		const actual = page.getByRole('button', {name: 'Фильтр: Активные'});
		await actual.focus();
		await page.keyboard.press('ArrowRight');
		await expect(actual).toBeFocused();
		expect(await actual.evaluate((node) => node.matches(':focus-visible'))).toBe(true);
		await expect(actual).toHaveCSS('box-shadow', forcedFocus);
	});
});

test.describe('ButtonGroup', () => {
	test('plate-bg меняет общую плашку, selected secondary использует собственную палитру', async ({page}) => {
		await visitStory(page, 'altum-components-buttongroup--custom-tokens');
		const group = page.getByTestId('custom-group-tokens');
		const selected = group.getByRole('button', {name: 'Выбрано'});
		const groupBackground = await group.evaluate((node) => getComputedStyle(node).backgroundColor);
		const selectedBackground = await selected.evaluate((node) => getComputedStyle(node).backgroundColor);
		const selectedImage = await selected.evaluate((node) => getComputedStyle(node).backgroundImage);
		expect(groupBackground).not.toBe('rgb(255, 255, 255)');
		expect(selectedBackground).not.toBe(groupBackground);
		expect(selectedImage).not.toBe('none');
		const selectedColor = await selected.evaluate((node) => getComputedStyle(node).color);
		const siblingColor = await group.getByRole('button', {name: 'Другое'}).evaluate((node) => getComputedStyle(node).color);
		expect(selectedColor).not.toBe(siblingColor);
	});

	test('hover подсвечивает рамку только наведённой кнопки и не меняет рамку группы', async ({page}) => {
		await visitStory(page, 'altum-components-buttongroup--all-variants');
		for (const variant of ['primary', 'secondary', 'tinted']) {
			const group = page.locator(`[data-button-group][aria-label="${variant}"]`);
			const before = await group.evaluate((node) => getComputedStyle(node).borderTopColor);
			const button = group.getByRole('button').nth(1);
			await button.hover();
			await expect.poll(async () => (
				await button.evaluate((node) => getComputedStyle(node, '::after').borderTopColor)
			)).not.toBe('rgba(0, 0, 0, 0)');
			await expect.poll(async () => (
				await group.evaluate((node) => getComputedStyle(node).borderTopColor)
			)).toBe(before);
		}
	});
});

test.describe('FieldGroup', () => {
	test('primary-кнопка сохраняет собственный контур варианта', async ({page}) => {
		await visitStory(page, 'altum-components-fieldgroup--interaction', {theme: 'dark'});
		const primary = page.getByRole('button', {name: 'Применить'});
		await expect(primary).not.toHaveCSS('border-top-color', 'rgb(102, 102, 107)');
	});

	test('hover всех сегментов использует общую рамку ряда', async ({page}) => {
		await visitStory(page, 'altum-components-fieldgroup--interaction');
		const group = page.locator('[data-field-group]').first();
		const input = page.getByLabel('Запрос');
		await input.hover();
		await page.waitForTimeout(250);
		const fieldBorder = await group.evaluate((node) => getComputedStyle(node).borderTopColor);
		const trigger = page.getByRole('button', {name: 'Период'});
		await trigger.hover();
		await page.waitForTimeout(250);
		const triggerGroup = trigger.locator('xpath=ancestor::*[@data-field-group]');
		const triggerBorder = await triggerGroup.evaluate((node) => getComputedStyle(node).borderTopColor);
		expect(triggerBorder).toBe(fieldBorder);
	});
});

test.describe('SegmentedControl', () => {
	test('выбранный secondary имеет чёткий inset-контур без blur', async ({page}) => {
		await visitStory(page, 'altum-components-segmentedcontrol--playground');
		await expect(page.locator('[data-indicator="thumb"]').first()).toHaveCSS('box-shadow', 'rgba(15, 23, 42, 0.06) 0px 0px 0px 1px inset');
	});

	test('disabled использует нейтральные токены без opacity', async ({page}) => {
		await visitStory(page, 'altum-examples-variants--buttons');
		const group = page.locator('[role="radiogroup"][aria-label="secondary"][data-disabled]').first();
		const selected = group.locator('[data-selected]').first();
		const thumb = group.locator('[data-indicator="thumb"]');
		await expect(group).toHaveCSS('opacity', '1');
		await expect(group).toHaveCSS('background-color', 'rgb(240, 243, 246)');
		await expect(thumb).toHaveCSS('background-color', 'rgb(223, 228, 234)');
		await expect(selected).toHaveCSS('color', 'rgb(148, 153, 160)');
		await expect(group.locator('button').first()).toHaveCSS('opacity', '1');
	});
});

test.describe('Notification', () => {
	test('показывает тост из playground', async ({page}) => {
		await visitStory(page, 'altum-components-notification--playground');
		await page.getByRole('button', {name: /Показать уведомление/i}).click();
		await expect(page.getByText(/Успешн|уведомлен/i).first()).toBeVisible({timeout: 5000});
	});

	test('все статусы имеют постоянную иконку и различимый title при duration=0', async ({page}) => {
		await visitStory(page, 'altum-components-notification--variants');
		for (const variant of [
			'info',
			'success',
			'warning',
			'error'
		]) {
			const card = page.locator(`[data-variant="${variant}"]`);
			await expect(card).toBeVisible();
			await expect(card.locator('svg')).not.toHaveCount(0);
			expect(await card.locator('[class*="statusIcon"]').count()).toBeGreaterThan(0);
		}
	});

	test('actionable и error по умолчанию persistent, явный undo duration сохраняет timer', async ({page}) => {
		await visitStory(page, 'altum-components-notification--with-actions');
		await page.getByRole('button', {name: 'Статичное с кнопками'}).click();
		await expect(page.getByText('Доступно обновление')).toBeVisible();
		await expect(page.getByText('Доступно обновление').locator('..')).not.toHaveAttribute('data-life');

		await visitStory(page, 'altum-components-notification--imperative-notify');
		await page.getByRole('button', {name: 'error'}).click();
		await expect(page.locator('[data-toast-id][data-variant="error"]')).not.toHaveAttribute('data-life');

		await visitStory(page, 'altum-components-notification--with-undo-countdown');
		await page.getByRole('button', {name: 'Создать задачу (toast)'}).click();
		await expect(page.locator('[data-toast-id][data-variant="success"]')).toHaveAttribute('data-life', '');
	});

	test('крестик запускает leave-анимацию и удаляет toast', async ({page}) => {
		await visitStory(page, 'altum-components-notification--interaction');
		await page.getByRole('button', {name: /Показать уведомление/i}).click();
		const card = page.getByRole('status').filter({hasText: 'Успешная операция'});
		await expect(card).toBeVisible();
		await card.hover();
		await card.getByRole('button', {name: 'Закрыть'}).click();
		await expect(card).toHaveCount(0);
	});
});

test.describe('Sidebar', () => {
	test('выбирает пункт навигации', async ({page}) => {
		await visitStory(page, 'altum-components-sidebar--playground');
		const orders = page.getByRole('button', {name: /Заказы/});
		await expect(page.getByRole('button', {name: 'Обзор'})).toHaveAttribute('aria-current', 'page');
		await orders.click();
		await expect(orders).toHaveAttribute('aria-current', 'page');
	});

	test('пункты — отдельные скруглённые плашки с Optical Bleed внутри колонки', async ({page}) => {
		await visitStory(page, 'altum-components-sidebar--playground');
		const active = page.getByRole('button', {name: 'Обзор'});
		const geometry = await active.evaluate((node) => {
			const aside = node.closest('aside');
			const nav = node.closest('nav');
			if (!aside || !nav) throw new Error('Sidebar geometry не найдена');
			const asideRect = aside.getBoundingClientRect();
			const itemRect = node.getBoundingClientRect();
			const style = getComputedStyle(node);
			const asideStyle = getComputedStyle(aside);
			return {
				insetStart: itemRect.left - asideRect.left - Number.parseFloat(asideStyle.borderLeftWidth),
				insetEnd: asideRect.right - itemRect.right - Number.parseFloat(asideStyle.borderRightWidth),
				height: itemRect.height,
				radius: style.borderTopLeftRadius,
				bleed: style.getPropertyValue('--_bleed'),
				navPadding: getComputedStyle(nav).paddingInlineStart,
				background: style.backgroundColor,
			};
		});
		expect(geometry.insetStart).toBeCloseTo(12, 0);
		expect(geometry.insetEnd).toBeCloseTo(12, 0);
		expect(geometry.height).toBe(36);
		expect(geometry.radius).toBe('12px');
		expect(geometry.bleed).toBe('12px');
		expect(geometry.navPadding).toBe('24px');
		expect(geometry.background).not.toBe('rgba(0, 0, 0, 0)');

		const orders = page.getByRole('button', {name: /Заказы/});
		await orders.hover();
		await expect.poll(() => orders.evaluate((node) => getComputedStyle(node).backgroundColor))
			.not.toBe('rgba(0, 0, 0, 0)');
		const hover = await orders.evaluate((node) => {
			const aside = node.closest('aside');
			if (!aside) throw new Error('Sidebar aside не найден');
			const asideRect = aside.getBoundingClientRect();
			const itemRect = node.getBoundingClientRect();
			const style = getComputedStyle(node);
			const asideStyle = getComputedStyle(aside);
			return {
				insetStart: itemRect.left - asideRect.left - Number.parseFloat(asideStyle.borderLeftWidth),
				radius: style.borderTopLeftRadius,
				background: style.backgroundColor,
			};
		});
		expect(hover.insetStart).toBeCloseTo(12, 0);
		expect(hover.radius).toBe('12px');
		expect(hover.background).not.toBe('rgba(0, 0, 0, 0)');

		await visitStory(page, 'altum-components-sidebar--collapsed');
		const collapsed = await page.getByRole('button', {name: 'Обзор'}).evaluate((node) => {
			const aside = node.closest('aside');
			if (!aside) throw new Error('Collapsed Sidebar aside не найден');
			const asideRect = aside.getBoundingClientRect();
			const itemRect = node.getBoundingClientRect();
			const asideStyle = getComputedStyle(aside);
			return {
				insetStart: itemRect.left - asideRect.left - Number.parseFloat(asideStyle.borderLeftWidth),
				width: itemRect.width,
			};
		});
		expect(collapsed.insetStart).toBeCloseTo(8, 0);
		expect(collapsed.width).toBe(48);
	});

	test('external trigger использует controlled Provider, custom breakpoint и один onChangeValue', async ({page}) => {
		await page.setViewportSize({
			width: 900,
			height: 700
		});
		await visitStory(page, 'altum-components-sidebar--external-mobile-trigger');
		const trigger = page.getByRole('button', {name: 'Открыть меню'});
		await expect(trigger).toBeVisible();
		await trigger.click();
		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();
		await dialog.getByRole('button', {name: 'Заказы'}).click();
		await expect(dialog).toBeHidden();
		await expect(page.getByTestId('external-active')).toHaveText('Active: orders');
		await expect(page.getByTestId('external-calls')).toHaveText('Calls: 1');
	});

	test('standalone uncontrolled root открывает Sheet из внутреннего trigger и выбирает пункт', async ({page}) => {
		await page.setViewportSize({
			width: 375,
			height: 812
		});
		await visitStory(page, 'altum-components-sidebar--internal-mobile-trigger');
		await page.getByRole('button', {name: 'Открыть меню'}).click();
		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();
		const orders = dialog.getByRole('button', {name: 'Заказы'});
		await orders.click();
		await expect(dialog).toBeHidden();
		await page.getByRole('button', {name: 'Открыть меню'}).click();
		const reopened = page.getByRole('dialog');
		await expect(reopened).toBeVisible();
		await expect(reopened.getByRole('button', {name: 'Заказы'})).toHaveAttribute('aria-current', 'page');
	});

	test('uncontrolled Provider синхронизирует несколько Sidebar без двойного выбора', async ({page}) => {
		await visitStory(page, 'altum-components-sidebar--uncontrolled-provider');
		const first = page.getByTestId('provider-first');
		const second = page.getByTestId('provider-second');
		await first.getByRole('button', {name: 'Заказы'}).click();
		await expect(first.getByRole('button', {name: 'Заказы'})).toHaveAttribute('aria-current', 'page');
		await expect(second.getByRole('button', {name: 'Заказы'})).toHaveAttribute('aria-current', 'page');
		await expect(first.getByRole('button', {name: 'Обзор'})).not.toHaveAttribute('aria-current', 'page');
	});
});
