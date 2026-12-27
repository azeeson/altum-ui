import type {Locator, Page} from '@playwright/test';
import {test, expect} from '@playwright/test';
import {
	effectiveBackground,
	parseColor,
	sourceOver,
	type RgbaColor,
} from '../helpers/contrast';
import {visitStory} from '../helpers/storybook';

async function readEffectiveBackground(locator: Locator): Promise<RgbaColor> {
	const backgrounds = await locator.evaluate((node) => {
		const colors: string[] = [];
		let current: Element | null = node;
		while (current) {
			colors.push(getComputedStyle(current).backgroundColor);
			current = current.parentElement;
		}
		return colors;
	});
	return effectiveBackground(backgrounds);
}

async function resolvedSystemHighlight(page: Page): Promise<string> {
	return page.evaluate(() => {
		const probe = document.createElement('div');
		probe.style.outline = '2px solid Highlight';
		document.body.append(probe);
		const color = getComputedStyle(probe).outlineColor;
		probe.remove();
		return color;
	});
}

async function checkForcedColorsOutline(page: Page, focused: Locator, outlined: Locator): Promise<void> {
	await expect(focused).toBeFocused();
	expect(await focused.evaluate((node) => node.matches(':focus-visible'))).toBe(true);
	await expect(outlined).toHaveCSS('outline-style', 'solid');
	await expect(outlined).toHaveCSS('outline-width', '2px');
	const highlight = await resolvedSystemHighlight(page);
	await expect(outlined).toHaveCSS('outline-color', highlight);
	const highlightColor = parseColor(highlight);
	expect(highlightColor.alpha, `System Highlight must be visible: ${highlight}`).toBeGreaterThan(0);
	const renderedHighlight = sourceOver(highlightColor, await readEffectiveBackground(outlined));
	expect(renderedHighlight.alpha, `Rendered system Highlight must be opaque: ${highlight}`).toBe(1);
}

test.describe('Dropdown', () => {
	test('открывает панель по клику на триггер и показывает контент', async ({page}) => {
		await visitStory(page, 'altum-components-dropdown--playground');

		const trigger = page.getByRole('button', {name: /Открыть/i});
		await expect(trigger).toHaveAttribute('popovertarget');

		await trigger.click();
		await expect(page.getByText('Содержимое выпадающей панели')).toBeVisible();

		const panel = page.locator('body').locator('div').filter({hasText: 'Содержимое выпадающей панели'}).last();
		const triggerBox = await trigger.boundingBox();
		const panelBox = await panel.boundingBox();

		expect(triggerBox).not.toBeNull();
		expect(panelBox).not.toBeNull();

		if (triggerBox && panelBox) {
			expect(panelBox.y).toBeGreaterThanOrEqual(triggerBox.y);
			expect(Math.abs(panelBox.x - triggerBox.x)).toBeLessThan(80);
		}
	});

	test('закрывается по клику снаружи', async ({page}) => {
		await visitStory(page, 'altum-components-dropdown--playground');

		await page.getByRole('button', {name: /Открыть/i}).click();
		await expect(page.getByText('Содержимое выпадающей панели')).toBeVisible();

		await page.mouse.click(8, 8);
		await expect(page.getByText('Содержимое выпадающей панели')).toBeHidden();
	});

	test('выбор в PopupSwitch не закрывает родителя', async ({page}) => {
		await visitStory(page, 'altum-components-dropdown--nested-popup-switch');

		await page.getByRole('button', {name: 'Длительность'}).click();
		const panelOpen = page.getByText('Панель длительности открыта');
		await expect(panelOpen).toBeVisible();

		const unit = page.getByRole('button', {name: 'Единица'});
		await unit.click();
		await page.getByRole('option', {
			name: 'ч',
			exact: true
		}).click();

		await expect(unit).toContainText('ч');
		await expect(panelOpen).toBeVisible();
		await expect(page.getByRole('listbox')).toBeHidden();
	});

	test('клавиатура в PopupSwitch не закрывает родителя', async ({page}) => {
		await visitStory(page, 'altum-components-dropdown--nested-popup-switch');

		await page.getByRole('button', {name: 'Длительность'}).click();
		const panelOpen = page.getByText('Панель длительности открыта');
		await expect(panelOpen).toBeVisible();

		const unit = page.getByRole('button', {name: 'Единица'});
		await unit.focus();
		await page.keyboard.press('ArrowDown');
		await expect(page.getByRole('listbox')).toBeVisible();
		await page.keyboard.press('ArrowDown');
		await page.keyboard.press('Enter');

		await expect(unit).toContainText('ч');
		await expect(panelOpen).toBeVisible();
	});

	test('выбор в Select не закрывает родителя', async ({page}) => {
		await visitStory(page, 'altum-components-dropdown--nested-select');

		await page.getByRole('button', {name: 'Время'}).click();
		const panelOpen = page.getByText('Панель времени открыта');
		await expect(panelOpen).toBeVisible();

		const select = page.getByRole('button', {name: /Часовой пояс/i});
		await select.click();
		await page.getByRole('option', {name: 'Лондон'}).click();

		await expect(select).toContainText('Лондон');
		await expect(panelOpen).toBeVisible();
		await expect(page.getByRole('listbox')).toBeHidden();
	});

	test('клик снаружи закрывает родителя с вложенным PopupSwitch', async ({page}) => {
		await visitStory(page, 'altum-components-dropdown--nested-popup-switch');

		await page.getByRole('button', {name: 'Длительность'}).click();
		await expect(page.getByText('Панель длительности открыта')).toBeVisible();

		await page.mouse.click(8, 8);
		await expect(page.getByText('Панель длительности открыта')).toBeHidden();
	});

	test('выбор пункта меню закрывает панель', async ({page}) => {
		await visitStory(page, 'altum-components-dropdown--usage-example');

		await page.getByRole('button', {name: 'Действия'}).click();
		await expect(page.getByRole('option', {name: 'Переименовать'})).toBeVisible();
		await page.getByRole('option', {name: 'Переименовать'}).click();

		await expect(page.getByText('Выбрано: Переименовать')).toBeVisible();
		await expect(page.getByRole('option', {name: 'Переименовать'})).toBeHidden();
	});
});

test.describe('Select', () => {
	test('открывает listbox и выбирает опцию', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-select--playground');

		const trigger = page.getByRole('button', {name: /Город/i});
		await trigger.click();

		const listbox = page.getByRole('listbox');
		await expect(listbox).toBeVisible();

		await page.getByRole('option', {name: 'Казань'}).click();
		await expect(trigger).toContainText('Казань');
		await expect(listbox).toBeHidden();
	});

	test('multiple: Enter переключает highlighted option без закрытия, Escape закрывает', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-multiselect--chip-layouts');

		const multiple = page.getByTestId('chip-layout-wrap');
		const trigger = multiple.getByRole('combobox');
		const chips = multiple.locator('[data-chip-layout] > [data-value]');
		const values = () => chips.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-value')));
		await expect(chips).toHaveCount(4);
		await trigger.focus();
		await page.keyboard.press('ArrowDown');

		const listbox = page.getByRole('listbox');
		await expect(listbox).toBeVisible();
		await page.keyboard.press('Home');
		const option = page.getByRole('option', {
			name: 'Москва',
			exact: true,
		});
		const optionId = await option.getAttribute('id');
		expect(optionId).not.toBeNull();
		await expect(trigger).toHaveAttribute('aria-activedescendant', optionId!);
		await expect(trigger).toBeFocused();

		await page.keyboard.press('Enter');
		await expect(option).toHaveAttribute('aria-selected', 'false');
		expect(await values()).toEqual(['spb', 'kazan', 'novosibirsk']);
		await expect(listbox).toBeVisible();

		await page.keyboard.press('Enter');
		await expect(option).toHaveAttribute('aria-selected', 'true');
		expect(await values()).toEqual([
			'spb',
			'kazan',
			'novosibirsk',
			'moscow',
		]);
		await expect(listbox).toBeVisible();

		await page.keyboard.press('Escape');
		await expect(listbox).toBeHidden();
		await expect(trigger).toBeFocused();
	});

	test('default single: Enter выбирает highlighted option и закрывает listbox', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-select--with-groups');

		const trigger = page.getByRole('button', {name: /Стек/i});
		await trigger.click();
		const listbox = page.getByRole('listbox');
		await expect(listbox).toBeVisible();
		const option = page.getByRole('option', {
			name: 'Vue',
			exact: true,
		});
		await option.focus();
		await expect(option).toBeFocused();
		await page.keyboard.press('Enter');

		await expect(trigger).toContainText('Vue');
		await expect(option).toHaveAttribute('aria-selected', 'true');
		await expect(listbox).toBeHidden();
	});

	test('filterable-стори фильтрует опции', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-select--playground');

		await page.getByRole('button', {name: /Город/i}).click();
		const filter = page.getByRole('searchbox');
		await expect(filter).toBeVisible();

		await filter.fill('Казань');
		await expect(page.getByRole('option', {name: 'Казань'})).toBeVisible();
		await expect(page.getByRole('option', {name: 'Москва'})).toHaveCount(0);
	});

	test('панель и триггер не уже самого длинного пункта', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-select--playground');

		const trigger = page.getByRole('button', {name: /Город/i});
		await trigger.click();

		const option = page.getByRole('option', {name: 'Санкт-Петербург'});
		await expect(option).toBeVisible();

		const truncated = await option.evaluate((el) => {
			const label = el.querySelector('span') ?? el;
			return label.scrollWidth > label.clientWidth + 1;
		});
		expect(truncated).toBe(false);

		const triggerBox = await trigger.boundingBox();
		expect(triggerBox).not.toBeNull();
		if (triggerBox) {
			expect(triggerBox.width).toBeGreaterThan(120);
		}
	});

	test('добавляет выбранный город в чипы', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-select--multiple');

		await page.getByRole('combobox').click();
		await expect(page.getByRole('listbox')).toBeVisible();

		await page.getByRole('option', {name: 'Санкт-Петербург'}).click();
		await expect(page.getByRole('combobox')).toContainText('Санкт-Петербург');
	});
});

test.describe('Select и MultiSelect — geometry и selected cues', () => {
	test('width=full растягивает Select и MultiSelect до content width родителя', async ({page}) => {
		const scenarios = [
			{
				storyId: 'altum-components-formfield-select--usage-example',
				role: 'button' as const,
				name: /Город/,
			},
			{
				storyId: 'altum-components-formfield-multiselect--with-filter',
				role: 'combobox' as const,
				name: undefined,
			},
		];
		for (const scenario of scenarios) {
			await visitStory(page, scenario.storyId);
			const control = page.getByRole(scenario.role, {name: scenario.name});
			const fieldRoot = page.locator('[data-field]').filter({has: control});
			await expect(fieldRoot).toHaveCount(1);
			await expect(fieldRoot.locator('[data-field-chrome]')).toHaveCount(1);
			const geometry = await fieldRoot.evaluate((node) => {
				const parent = node.parentElement;
				const chrome = node.querySelector<HTMLElement>('[data-field-chrome]');
				if (!parent || !chrome) throw new Error('Full-width field geometry is incomplete');
				const parentStyle = getComputedStyle(parent);
				const parentContentWidth = parent.clientWidth
					- Number.parseFloat(parentStyle.paddingLeft)
					- Number.parseFloat(parentStyle.paddingRight);
				return {
					parentContentWidth,
					field: node.getBoundingClientRect().width,
					chrome: chrome.getBoundingClientRect().width,
				};
			});
			for (const [part, width] of Object.entries(geometry)) {
				if (part === 'parentContentWidth') continue;
				expect(
					Math.abs(width - geometry.parentContentWidth),
					`${scenario.storyId}: ${part} must match parent content width`,
				).toBeLessThanOrEqual(1);
			}
		}
	});

	test('single Select и standalone Listbox показывают выбор фоном без галки', async ({page}) => {
		await visitStory(page, 'altum-examples-variants--open-states');
		const selected = page.getByRole('option', {
			name: 'Бета',
			exact: true
		});
		await expect(selected).toHaveCount(2);
		for (let index = 0; index < 2; index += 1) {
			await expect(selected.nth(index)).toHaveAttribute('aria-selected', 'true');
			await expect(selected.nth(index).locator('svg')).toHaveCount(0);
			await expect(selected.nth(index)).toHaveCSS('box-shadow', 'none');
		}
		const unselected = page.getByRole('option', {
			name: 'Альфа',
			exact: true
		});
		await expect(unselected).toHaveCount(2);
		for (let index = 0; index < 2; index += 1) {
			await expect(unselected.nth(index).locator('svg')).toHaveCount(0);
		}
	});

	test('выпадающая панель Select с error якорится к рамке поля, а не под текст ошибки', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-select--disabled');
		const errorField = page.locator('[data-field][data-error]');
		const trigger = errorField.locator('button[popovertarget]');
		await trigger.click();
		const panelId = await trigger.getAttribute('popovertarget');
		expect(panelId).not.toBeNull();
		const panel = page.locator(`#${panelId!}`);
		await expect(panel).toBeVisible();
		const metrics = await errorField.evaluate((field, id) => {
			const chrome = field.querySelector<HTMLElement>('[data-field-chrome]');
			const alert = field.querySelector<HTMLElement>('[role="alert"]');
			const popover = document.getElementById(id);
			if (!chrome || !alert || !popover) throw new Error('Select error geometry is incomplete');
			return {
				chromeBottom: chrome.getBoundingClientRect().bottom,
				alertBottom: alert.getBoundingClientRect().bottom,
				panelTop: popover.getBoundingClientRect().top,
			};
		}, panelId!);
		expect(metrics.alertBottom).toBeGreaterThan(metrics.chromeBottom);
		expect(Math.abs(metrics.panelTop - (metrics.chromeBottom + 4))).toBeLessThanOrEqual(2);
		expect(metrics.panelTop).toBeLessThan(metrics.alertBottom);
	});

	test('single chipLayout даёт точный +N, wrap не скрывает chips, resize пересчитывает', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-multiselect--chip-layouts');
		const single = page.getByTestId('chip-layout-single');
		const wrap = page.getByTestId('chip-layout-wrap');
		const row = single.locator('[data-chip-layout]');
		const visible = row.locator(':scope > [data-value]');
		const before = await visible.count();
		expect(before).toBeGreaterThan(0);
		expect(before).toBeLessThan(4);
		const counterText = async () => row.evaluate((node) => (
			Array.from(node.children).find((child) => /^\+[1-9]\d*$/.test(child.textContent?.trim() ?? ''))?.textContent?.trim()
		));
		expect(await counterText()).toBe(`+${4 - before}`);
		await expect(wrap.locator('[data-chip-layout] > [data-value]')).toHaveCount(4);
		expect(await wrap.locator('[data-chip-layout]').evaluate((node) => /\+\d/.test(node.textContent ?? ''))).toBe(false);
		const singleHeight = await single.locator('[data-field-chrome]').evaluate((node) => node.getBoundingClientRect().height);
		const wrapHeight = await wrap.locator('[data-field-chrome]').evaluate((node) => node.getBoundingClientRect().height);
		expect(wrapHeight).toBeGreaterThan(singleHeight);
		await page.setViewportSize({
			width: 250,
			height: 700
		});
		await expect.poll(async () => visible.count()).toBeLessThan(before);
		const after = await visible.count();
		expect(await counterText()).toBe(`+${4 - after}`);
	});

	test('single chipLayout синхронно обновляет chips, counter и selected cues при повторном выборе', async ({page}) => {
		await page.setViewportSize({
			width: 450,
			height: 700,
		});
		await visitStory(page, 'altum-components-formfield-multiselect--chip-layouts');
		const single = page.getByTestId('chip-layout-single');
		const row = single.locator('[data-chip-layout]');
		const chips = row.locator(':scope > [data-value]');
		const counter = row.locator(':scope > span').filter({hasText: /^\+[1-9]\d*$/});
		await expect(chips).toHaveCount(2);
		expect(await chips.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-value')))).toEqual(['moscow', 'spb']);
		await expect(counter).toHaveText('+2');
		await single.getByRole('combobox').focus();
		await page.keyboard.press('ArrowDown');
		await expect(page.getByRole('listbox')).toBeVisible();
		const option = page.getByRole('option', {
			name: 'Санкт-Петербург',
			exact: true,
		});
		await expect(option).toHaveAttribute('aria-selected', 'true');
		await expect(option.locator('svg')).toHaveCount(1);

		await option.click();
		await expect(chips).toHaveCount(3);
		expect(await chips.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-value')))).toEqual(['moscow', 'kazan', 'novosibirsk']);
		await expect(counter).toHaveCount(0);
		await expect(option).toHaveAttribute('aria-selected', 'false');
		await expect(option.locator('svg')).toHaveCount(0);

		await option.click();
		await expect(chips).toHaveCount(2);
		expect(await chips.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-value')))).toEqual(['moscow', 'kazan']);
		await expect(counter).toHaveText('+2');
		await expect(option).toHaveAttribute('aria-selected', 'true');
		await expect(option.locator('svg')).toHaveCount(1);
	});

	test('чипы MultiSelect имеют шкалу 17/19/22 и не пересекаются с label и chrome', async ({page}) => {
		const cases = [
			{
				size: 'sm',
				chip: 17,
				remove: 15,
				icon: 9,
			},
			{
				size: 'md',
				chip: 19,
				remove: 17,
				icon: 10,
			},
			{
				size: 'lg',
				chip: 22,
				remove: 18,
				icon: 10,
			},
		] as const;
		for (const item of cases) {
			await visitStory(
				page,
				`altum-components-formfield-multiselect--playground&args=size:${item.size};width:md`,
			);
			const geometry = await page.locator('[data-field]').first().evaluate((field) => {
				const chrome = field.querySelector('[data-field-chrome]');
				const label = field.querySelector('label');
				const chip = field.querySelector('[data-value]');
				const remove = chip?.querySelector('[data-chip-action="remove"]');
				const icon = remove?.querySelector('svg');
				if (!chrome || !label || !chip || !remove || !icon) throw new Error('MultiSelect geometry is incomplete');
				const chromeRect = chrome.getBoundingClientRect();
				const labelRect = label.getBoundingClientRect();
				const chipRect = chip.getBoundingClientRect();
				const removeRect = remove.getBoundingClientRect();
				const iconRect = icon.getBoundingClientRect();
				return {
					chromeTop: chromeRect.top,
					chromeBottom: chromeRect.bottom,
					labelBottom: labelRect.bottom,
					chipTop: chipRect.top,
					chipBottom: chipRect.bottom,
					chipHeight: chipRect.height,
					removeTop: removeRect.top,
					removeBottom: removeRect.bottom,
					removeWidth: removeRect.width,
					removeHeight: removeRect.height,
					iconWidth: iconRect.width,
					iconHeight: iconRect.height,
				};
			});
			expect(geometry.chipHeight).toBe(item.chip);
			expect(geometry.removeWidth).toBe(item.remove);
			expect(geometry.removeHeight).toBe(item.remove);
			expect(geometry.iconWidth).toBe(item.icon);
			expect(geometry.iconHeight).toBe(item.icon);
			expect(geometry.chipTop).toBeGreaterThanOrEqual(geometry.labelBottom - 0.01);
			expect(geometry.chipTop).toBeGreaterThanOrEqual(geometry.chromeTop);
			expect(geometry.chipBottom).toBeLessThanOrEqual(geometry.chromeBottom - 1 + 0.01);
			expect(geometry.removeTop).toBeGreaterThanOrEqual(geometry.chipTop);
			expect(geometry.removeBottom).toBeLessThanOrEqual(geometry.chipBottom);
		}
	});
});

test.describe('TextField — forced colors', () => {
	test('forced colors: Button AllVariants получает system Highlight через keyboard focus', async ({page}) => {
		await page.emulateMedia({forcedColors: 'active'});
		expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
		await visitStory(page, 'altum-components-button--all-variants');
		await page.keyboard.press('Tab');
		const button = page.getByRole('button', {
			name: 'Продолжить',
			exact: true,
		});
		await checkForcedColorsOutline(page, button, button);
	});

	test('forced colors: TextField LabelPlacement получает system Highlight через keyboard focus', async ({page}) => {
		await page.emulateMedia({forcedColors: 'active'});
		expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);
		await visitStory(page, 'altum-components-formfield-textfield--label-placement');
		const input = page.locator('#storybook-root input:not([aria-label])');
		const field = page.locator('#storybook-root [data-field]').filter({
			has: page.locator('input:not([aria-label])'),
		});
		await expect(field).toHaveCount(1);
		await page.keyboard.press('Tab');
		await checkForcedColorsOutline(page, input, field.locator('[data-field-chrome]'));
	});
});

test.describe('Checkbox', () => {
	test('переключается в playground-стори', async ({page}) => {
		await visitStory(page, 'altum-components-checkbox--playground');

		const checkbox = page.getByRole('checkbox', {name: /Запомнить меня/i});
		await expect(checkbox).not.toBeChecked();

		await page.getByText('Запомнить меня на 30 дней').click();
		await expect(checkbox).toBeChecked();

		await page.getByText('Запомнить меня на 30 дней').click();
		await expect(checkbox).not.toBeChecked();
	});

	test('принимает controlled-состояние checked', async ({page}) => {
		await visitStory(page, 'altum-test-interaction--checkbox-forced-checked');

		const checkbox = page.getByTestId('forced-checkbox');
		await expect(checkbox).toBeChecked();
	});

	test('controlled-харнесс обновляет вывод', async ({page}) => {
		await visitStory(page, 'altum-test-interaction--checkbox-controlled');

		const state = page.getByTestId('checkbox-state');

		await expect(state).toHaveText('unchecked');
		await page.getByText('Тестовый флажок').click();
		await expect(state).toHaveText('checked');
	});
});

test.describe('Switch', () => {
	test('переключается по клику', async ({page}) => {
		await visitStory(page, 'altum-components-switch--playground');

		const toggle = page.getByRole('switch').first();
		const initial = await toggle.isChecked();

		await page.getByText('Включить тёмный режим').click();
		await expect(toggle).toBeChecked({checked: !initial});

		await page.getByText('Включить тёмный режим').click();
		await expect(toggle).toBeChecked({checked: initial});
	});
});

test.describe('Radio', () => {
	test('группа выбирает одну опцию', async ({page}) => {
		await visitStory(page, 'altum-components-radio--group');

		const optionB = page.getByRole('radio', {name: 'PayPal'});
		const optionC = page.getByRole('radio', {name: 'ЮKassa'});

		await page.getByText('PayPal', {exact: true}).click();
		await expect(optionB).toBeChecked();
		await expect(optionC).not.toBeChecked();

		await page.getByText('ЮKassa', {exact: true}).click();
		await expect(optionC).toBeChecked();
		await expect(optionB).not.toBeChecked();
	});
});

test.describe('Toggles — onChangeValue', () => {
	test('Checkbox отдаёт checked в onChangeValue и обновляет controlled-вывод', async ({page}) => {
		await visitStory(page, 'altum-test-interaction--checkbox-controlled');
		const checkbox = page.getByTestId('test-checkbox');
		await expect(page.getByTestId('checkbox-state')).toHaveText('unchecked');
		await page.getByText('Тестовый флажок', {exact: true}).click();
		await expect(checkbox).toBeChecked();
		await expect(page.getByTestId('checkbox-state')).toHaveText('checked');
		await page.getByText('Тестовый флажок', {exact: true}).click();
		await expect(page.getByTestId('checkbox-state')).toHaveText('unchecked');
	});

	test('Checkbox принимает нативный onChange и значение в onChangeValue', async ({page}) => {
		await visitStory(page, 'altum-test-interaction--checkbox-native-change');
		const checkbox = page.getByTestId('native-checkbox');
		await expect(page.getByTestId('native-checkbox-state')).toHaveText('unchecked');
		await page.getByText('Нативное событие', {exact: true}).click();
		await expect(checkbox).toBeChecked();
		await expect(page.getByTestId('native-checkbox-state')).toHaveText('checked');
		await expect(page.getByTestId('native-checkbox-events')).toHaveText('1');
		await expect(page.getByTestId('native-checkbox-values')).toHaveText('1');
	});
});

test.describe('Steps — value', () => {
	test('value задаёт aria-current текущего шага', async ({page}) => {
		await visitStory(page, 'altum-components-steps--playground');
		const current = page.locator('li[aria-current="step"]');
		await expect(current).toHaveCount(1);
		await expect(current).toContainText('Загрузка документов');
	});
});

test.describe('Timeline — value', () => {
	test('value подсвечивает один текущий пункт', async ({page}) => {
		await visitStory(page, 'altum-components-timeline--current-value');
		const current = page.locator('[data-current]');
		await expect(current).toHaveCount(1);
		await expect(current).toContainText('Оплачен');
	});
});

test.describe('FormSection — tone', () => {
	test('Group.Action показывает status с заданным tone', async ({page}) => {
		await visitStory(page, 'altum-components-formsection--rows-and-actions');
		const status = page.getByText('Не подтверждена', {exact: true});
		await expect(status).toBeVisible();
		const [statusColor, labelColor] = await Promise.all([status.evaluate((node) => getComputedStyle(node).color), page.getByText('Пуш-уведомления', {exact: true}).first().evaluate((node) => getComputedStyle(node).color),]);
		expect(statusColor).not.toBe(labelColor);
	});
});

test.describe('Tabs', () => {
	test('переключает активную панель вкладки', async ({page}) => {
		await visitStory(page, 'altum-components-tabs--playground');

		const tabs = page.getByRole('tab');
		const count = await tabs.count();
		test.skip(count < 2, 'Нужно хотя бы две вкладки');

		const secondTab = tabs.nth(1);
		await secondTab.click();
		await expect(secondTab).toHaveAttribute('aria-selected', 'true');
		await expect(page.getByRole('tabpanel')).toContainText('приложения');
	});
});

test.describe('PopupSwitch', () => {
	test('открывает список под кнопкой', async ({page}) => {
		await visitStory(page, 'altum-components-popupswitch--playground');

		const trigger = page.getByRole('button', {name: 'Неделя'});
		await expect(trigger).toHaveAttribute('aria-expanded', 'false');
		await expect(trigger).toHaveAttribute('aria-haspopup', 'listbox');

		await trigger.click();
		await expect(trigger).toHaveAttribute('aria-expanded', 'true');

		const listbox = page.getByRole('listbox');
		const option = page.getByRole('option', {
			name: 'Неделя',
			exact: true
		});
		await expect(listbox).toBeVisible();
		await expect(option).toHaveAttribute('aria-selected', 'true');
	});

	test('выбор пункта меняет подпись и закрывает список', async ({page}) => {
		await visitStory(page, 'altum-components-popupswitch--playground');

		await page.getByRole('button', {name: 'Неделя'}).click();
		await page.getByRole('option', {
			name: 'Месяц',
			exact: true
		}).click();

		const trigger = page.getByRole('button', {name: 'Месяц'});
		await expect(trigger).toBeVisible();
		await expect(trigger).toHaveAttribute('aria-expanded', 'false');
		await expect(page.getByRole('listbox')).toBeHidden();
	});

	test('Escape закрывает список и возвращает фокус на кнопку', async ({page}) => {
		await visitStory(page, 'altum-components-popupswitch--playground');

		const trigger = page.getByRole('button', {name: 'Неделя'});
		await trigger.click();
		await expect(page.getByRole('listbox')).toBeVisible();

		await page.keyboard.press('Escape');
		await expect(page.getByRole('listbox')).toBeHidden();
		await expect(trigger).toBeFocused();
	});

	test('клик снаружи закрывает список', async ({page}) => {
		await visitStory(page, 'altum-components-popupswitch--playground');

		await page.getByRole('button', {name: 'Неделя'}).click();
		await expect(page.getByRole('listbox')).toBeVisible();

		const viewport = page.viewportSize();
		await page.mouse.click((viewport?.width ?? 900) - 8, (viewport?.height ?? 700) - 8);
		await expect(page.getByRole('listbox')).toBeHidden();
	});

	test('стрелки и Enter выбирают пункт', async ({page}) => {
		await visitStory(page, 'altum-components-popupswitch--playground');

		const trigger = page.getByRole('button', {name: 'Неделя'});
		await trigger.focus();
		await page.keyboard.press('ArrowDown');

		await expect(page.getByRole('listbox')).toBeVisible();
		await expect(page.getByRole('option', {
			name: 'Неделя',
			exact: true
		})).toBeFocused();

		await page.keyboard.press('ArrowDown');
		await expect(page.getByRole('option', {
			name: 'Месяц',
			exact: true
		})).toBeFocused();

		await page.keyboard.press('Enter');
		await expect(page.getByRole('button', {name: 'Месяц'})).toBeFocused();
		await expect(page.getByRole('listbox')).toBeHidden();
	});

	test('длинный список у нижнего края не вылезает из вьюпорта', async ({page}) => {
		await visitStory(page, 'altum-components-popupswitch--near-bottom');

		const trigger = page.getByRole('button', {name: 'Пункт 12'});
		const triggerBox = await trigger.boundingBox();
		await trigger.click();
		const listbox = page.getByRole('listbox');
		await expect(listbox).toBeVisible();

		const box = await listbox.boundingBox();
		const selectedBox = await listbox.getByRole('option', {
			name: 'Пункт 12',
			exact: true,
		}).boundingBox();
		const viewport = page.viewportSize();
		expect(box).not.toBeNull();
		expect(triggerBox).not.toBeNull();
		expect(selectedBox).not.toBeNull();
		expect(viewport).not.toBeNull();
		if (box && triggerBox && selectedBox && viewport) {
			expect(box.y).toBeGreaterThanOrEqual(7);
			expect(box.y + box.height).toBeLessThanOrEqual(viewport.height - 7);
			expect(Math.abs(selectedBox.y - triggerBox.y)).toBeLessThanOrEqual(8);
		}
	});

	test('длинный список выравнивает выбранный пункт с кнопкой и не улетает за экран', async ({page}) => {
		await visitStory(page, 'altum-components-popupswitch--long-list');

		const trigger = page.getByRole('button', {name: 'Пункт 12'});
		const triggerBox = await trigger.boundingBox();
		await trigger.click();
		const listbox = page.getByRole('listbox');
		await expect(listbox).toBeVisible();

		const box = await listbox.boundingBox();
		const selectedBox = await listbox.getByRole('option', {
			name: 'Пункт 12',
			exact: true,
		}).boundingBox();
		const viewport = page.viewportSize();
		expect(box).not.toBeNull();
		expect(triggerBox).not.toBeNull();
		expect(selectedBox).not.toBeNull();
		expect(viewport).not.toBeNull();
		if (box && triggerBox && selectedBox && viewport) {
			expect(box.y).toBeGreaterThanOrEqual(7);
			expect(box.y + box.height).toBeLessThanOrEqual(viewport.height - 7);
			expect(Math.abs(selectedBox.y - triggerBox.y)).toBeLessThanOrEqual(2);
			expect(selectedBox.height).toBeCloseTo(triggerBox.height, 0);
		}
	});

	test('длинный список у верхнего края с последним пунктом остаётся во вьюпорте', async ({page}) => {
		await visitStory(page, 'altum-components-popupswitch--near-top');

		await page.getByRole('button', {name: 'Пункт 24'}).click();
		const listbox = page.getByRole('listbox');
		await expect(listbox).toBeVisible();

		const box = await listbox.boundingBox();
		const selectedBox = await listbox.getByRole('option', {
			name: 'Пункт 24',
			exact: true,
		}).boundingBox();
		const viewport = page.viewportSize();
		expect(box).not.toBeNull();
		expect(selectedBox).not.toBeNull();
		expect(viewport).not.toBeNull();
		if (box && selectedBox && viewport) {
			expect(box.y).toBeGreaterThanOrEqual(7);
			expect(box.y + box.height).toBeLessThanOrEqual(viewport.height - 7);
			expect(selectedBox.y).toBeGreaterThanOrEqual(box.y);
			expect(selectedBox.y + selectedBox.height).toBeLessThanOrEqual(box.y + box.height + 1);
		}
	});

	test('совмещает выбранный пункт с триггером без вертикального смещения для sm/md/lg', async ({page}) => {
		for (const size of ['sm', 'md', 'lg'] as const) {
			await visitStory(page, `altum-components-popupswitch--playground&args=size:${size}`);
			await page.evaluate(() => {
				const trigger = document.querySelector('button[popovertarget]');
				const container = trigger?.parentElement?.parentElement;
				if (container instanceof HTMLElement) container.style.paddingTop = '140px';
			});

			const trigger = page.getByRole('button', {name: 'Неделя'});
			const triggerBox = await trigger.boundingBox();
			await trigger.click();
			const listbox = page.getByRole('listbox');
			await expect(listbox).toBeVisible();
			const weekBox = await listbox.getByRole('option', {
				name: 'Неделя',
				exact: true,
			}).boundingBox();
			expect(triggerBox).not.toBeNull();
			expect(weekBox).not.toBeNull();
			if (triggerBox && weekBox) {
				expect(Math.abs(weekBox.x - triggerBox.x)).toBeLessThan(1);
				expect(Math.abs(weekBox.y - triggerBox.y)).toBeLessThan(1);
			}

			await listbox.getByRole('option', {
				name: 'Месяц',
				exact: true,
			}).click();
			await expect(listbox).toBeHidden();

			const monthTrigger = page.getByRole('button', {name: 'Месяц'});
			const monthTriggerBox = await monthTrigger.boundingBox();
			await monthTrigger.click();
			await expect(listbox).toBeVisible();
			const monthBox = await listbox.getByRole('option', {
				name: 'Месяц',
				exact: true,
			}).boundingBox();
			expect(monthTriggerBox).not.toBeNull();
			expect(monthBox).not.toBeNull();
			if (monthTriggerBox && monthBox) {
				expect(Math.abs(monthBox.x - monthTriggerBox.x)).toBeLessThan(1);
				expect(Math.abs(monthBox.y - monthTriggerBox.y)).toBeLessThan(1);
			}
		}
	});
});

test.describe('Accordion', () => {
	test('open → close → reopen переключает details[open] и видимость', async ({page}) => {
		await visitStory(page, 'altum-components-accordion--playground');

		const title = 'Как изменить тарифный план?';
		const trigger = page.locator('summary').filter({
			has: page.getByRole('heading', {
				name: title,
				exact: true
			}),
		});
		const item = page.locator('details[data-accordion-item]').filter({has: trigger});
		const panel = item.locator(':scope > div');
		await expect(panel).toHaveCount(1);
		await expect(item).not.toHaveAttribute('open');
		await expect(panel).toBeHidden();

		await trigger.click();
		await expect(item).toHaveAttribute('open', '');
		await expect(panel).toBeVisible();
		await expect(page.getByText('Настроек профиля')).toBeVisible();

		await trigger.click();
		await expect(item).not.toHaveAttribute('open');
		await expect(panel).toBeHidden();

		await trigger.click();
		await expect(item).toHaveAttribute('open', '');
		await expect(panel).toBeVisible();
	});

	for (const key of ['Enter', 'Space'] as const) {
		test(`${key} переключает секцию после focus и сохраняет focus`, async ({page}) => {
			await visitStory(page, 'altum-components-accordion--playground');

			const title = 'Как изменить тарифный план?';
			const trigger = page.locator('summary').filter({
				has: page.getByRole('heading', {
					name: title,
					exact: true
				}),
			});
			const item = page.locator('details[data-accordion-item]').filter({has: trigger});
			const panel = item.locator(':scope > div');
			await expect(panel).toHaveCount(1);
			await trigger.focus();
			await expect(trigger).toBeFocused();
			await page.keyboard.press(key);
			await expect(item).toHaveAttribute('open', '');
			await expect(panel).toBeVisible();
			await expect(trigger).toBeFocused();

			await page.keyboard.press(key);
			await expect(item).not.toHaveAttribute('open');
			await expect(panel).toBeHidden();
			await expect(trigger).toBeFocused();
		});
	}

	test('h3 внутри summary сохраняет структуру и accessible names', async ({page}) => {
		await visitStory(page, 'altum-components-accordion--playground');

		const titles = ['Как изменить тарифный план?', 'Есть ли бесплатный период?'];
		const triggers = page.locator('summary').filter({has: page.locator('h3')});
		const items = page.locator('details[data-accordion-item]');
		const panels = items.locator(':scope > div');
		await expect(triggers).toHaveCount(2);
		await expect(panels).toHaveCount(2);

		for (const title of titles) {
			const heading = page.getByRole('heading', {
				name: title,
				exact: true,
				level: 3,
			});
			const trigger = page.locator('summary').filter({has: heading});
			await expect(heading).toHaveCount(1);
			await expect(trigger).toHaveCount(1);
			await expect(trigger).toHaveAccessibleName(title, {exact: true});
		}

		await triggers.first().click();
		await expect(items.first()).toHaveAttribute('open', '');
		await expect(panels.first()).toBeVisible();
	});

	test('Compound скрывает содержимое и вложенную button из role-based queries при close', async ({page}) => {
		await visitStory(page, 'altum-components-accordion--compound');

		const title = 'Кастомная разметка в Content';
		const trigger = page.locator('summary').filter({
			has: page.getByRole('heading', {
				name: title,
				exact: true
			}),
		});
		const item = page.locator('details[data-accordion-item]').filter({has: trigger});
		const panel = item.locator(':scope > div');
		const action = page.getByRole('button', {
			name: 'Действие',
			exact: true,
		});
		await expect(panel).toHaveCount(1);
		await expect(item).not.toHaveAttribute('open');
		await expect(panel).toBeHidden();
		await expect(action).toHaveCount(0);

		await trigger.click();
		await expect(item).toHaveAttribute('open', '');
		await expect(panel).toBeVisible();
		await expect(action).toBeVisible();

		await trigger.click();
		await expect(item).not.toHaveAttribute('open');
		await expect(panel).toBeHidden();
		await expect(action).toHaveCount(0);
	});

	test('multiple держит две секции открытыми и закрывает их независимо', async ({page}) => {
		await visitStory(page, 'altum-components-accordion--multiple-expanded');

		const historyTitle = 'Где посмотреть историю оплат?';
		const supportTitle = 'Как связаться с поддержкой?';
		const historyTrigger = page.locator('summary').filter({
			has: page.getByRole('heading', {
				name: historyTitle,
				exact: true
			}),
		});
		const supportTrigger = page.locator('summary').filter({
			has: page.getByRole('heading', {
				name: supportTitle,
				exact: true
			}),
		});
		const historyItem = page.locator('details[data-accordion-item]').filter({has: historyTrigger});
		const supportItem = page.locator('details[data-accordion-item]').filter({has: supportTrigger});
		const historyPanel = historyItem.locator(':scope > div');
		const supportPanel = supportItem.locator(':scope > div');
		await expect(historyItem).toHaveAttribute('open', '');
		await expect(supportItem).toHaveAttribute('open', '');
		await expect(historyPanel).toBeVisible();
		await expect(supportPanel).toBeVisible();

		await historyTrigger.click();
		await expect(historyItem).not.toHaveAttribute('open');
		await expect(historyPanel).toBeHidden();
		await expect(supportItem).toHaveAttribute('open', '');
		await expect(supportPanel).toBeVisible();
	});
});


test.describe('Frequently Used — реальные сценарии', () => {
	test('pagination меняет строки, а поиск сбрасывает страницу и счётчики', async ({page}) => {
		await visitStory(page, 'altum-examples-frequently-used--real-usage-matrix');
		const table = page.getByRole('table');
		await expect(table).toContainText('Production API');
		await expect(table).toContainText('Web frontend');
		await expect(table).not.toContainText('Database TCP');
		await page.getByRole('button', {name: /Следующая страница/}).first().click();
		await expect(table).toContainText('Database TCP');
		await expect(table).toContainText('Queue worker');
		await expect(table).not.toContainText('Production API');
		const search = page.getByRole('searchbox', {name: 'Поиск мониторов'});
		await search.fill('api');
		await expect(table).toContainText('Production API');
		await expect(table).not.toContainText('Database TCP');
		await expect(page.getByText('Найдено: 1 · Выбрано: 0', {exact: true})).toBeVisible();
	});

	test('ValidatedForm сохраняет values, снимает dirty и создаёт один status', async ({page}) => {
		await visitStory(page, 'altum-examples-frequently-used--real-usage-matrix');
		const name = page.getByRole('textbox', {
			name: 'Имя',
			exact: true
		});
		const email = page.getByRole('textbox', {
			name: 'Email',
			exact: true
		});
		await name.fill('Altum');
		await email.fill('altum@example.com');
		await expect(page.getByText('Есть несохранённые изменения', {exact: true})).toHaveCount(1);
		await page.getByRole('button', {name: 'Проверить и сохранить'}).click();
		await page.getByRole('button', {name: 'Завершить сохранение успешно'}).click();
		await expect(name).toHaveValue('Altum');
		await expect(email).toHaveValue('altum@example.com');
		await expect(page.getByText('Есть несохранённые изменения', {exact: true})).toHaveCount(0);
		await expect(page.getByRole('status').filter({hasText: 'Сохранено: Altum · altum@example.com'})).toHaveCount(1);
	});

	test('monitor form обновляет baseline без сброса значений и второго live-region', async ({page}) => {
		await visitStory(page, 'altum-examples-frequently-used--real-usage-matrix');
		const name = page.getByRole('textbox', {
			name: 'Название',
			exact: true
		});
		await name.fill('Production API v2');
		await expect(page.getByText('Есть несохранённые изменения', {exact: true})).toHaveCount(1);
		await page.getByRole('button', {name: 'Сохранить монитор'}).click();
		await expect(name).toHaveValue('Production API v2');
		await expect(page.getByText('Есть несохранённые изменения', {exact: true})).toHaveCount(0);
		await expect(page.getByRole('status').filter({hasText: 'Монитор сохранён'})).toHaveCount(1);
	});

	test('platform shortcut открывает CommandPalette, подсказка и текст не склеены', async ({page}) => {
		await visitStory(page, 'altum-examples-frequently-used--real-usage-matrix');
		const apple = await page.evaluate(() => /Mac|iPhone|iPad/.test(navigator.platform));
		await expect(page.getByText(apple ? '⌘K' : 'Ctrl+K', {exact: true}).first()).toBeVisible();
		await page.keyboard.press(apple ? 'Meta+k' : 'Control+k');
		await expect(page.getByRole('dialog')).toBeVisible();
		await page.keyboard.press('Escape');
		await page.getByRole('button', {name: 'Перенести уведомление'}).click();
		await expect(page.getByRole('button', {
			name: 'На 15 минут',
			exact: true
		})).toBeVisible();
		await expect(page.getByText('На15 минут', {exact: true})).toHaveCount(0);
	});

	test('sticky TOC имеет layer 20 и непрозрачный background', async ({page}) => {
		await visitStory(page, 'altum-examples-frequently-used--real-usage-matrix');
		const toc = page.getByRole('link', {name: /Действия/}).first().locator('..');
		await expect(toc).toHaveCSS('position', 'sticky');
		await expect(toc).toHaveCSS('z-index', '20');
		const background = await toc.evaluate((node) => getComputedStyle(node).backgroundColor);
		expect(background).not.toBe('transparent');
		expect(background).not.toBe('rgba(0, 0, 0, 0)');
		await expect(toc).toHaveCSS('backdrop-filter', 'none');
	});
});

test.describe('PopupSwitch — Stable Width', () => {
	test('ширина триггера не меняется при открытии для sm/md/lg', async ({page}) => {
		for (const size of ['sm', 'md', 'lg']) {
			await visitStory(page, `altum-components-popupswitch--playground&args=width:options;size:${size}`);
			const trigger = page.locator('button[popovertarget]').first();
			const before = await trigger.boundingBox();
			expect(before).not.toBeNull();
			await trigger.click();

			const listbox = page.getByRole('listbox');
			await expect(listbox).toBeVisible();
			const after = await trigger.boundingBox();
			expect(after).not.toBeNull();
			if (!before || !after) continue;
			expect(Math.abs(after.width - before.width), size).toBeLessThanOrEqual(0.5);

			const selected = await listbox.getByRole('option', {
				name: 'День',
				exact: true
			}).boundingBox();
			expect(selected).not.toBeNull();
			if (selected) {
				expect(Math.abs(selected.width - before.width), size).toBeLessThanOrEqual(0.5);
				expect(Math.abs(selected.x - before.x), size).toBeLessThanOrEqual(0.5);
			}
			await page.keyboard.press('Escape');
		}
	});
});
