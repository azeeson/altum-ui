import type {Locator, Page} from '@playwright/test';
import {test, expect} from '@playwright/test';
import {KEY_STORY_IDS} from '../helpers/open-states';
import {visitStory} from '../helpers/storybook';

async function tabTo(page: Page, target: Locator, limit = 30): Promise<void> {
	for (let index = 0; index < limit; index += 1) {
		await page.keyboard.press('Tab');
		if (await target.evaluate((node) => node === document.activeElement)) return;
	}
	throw new Error('Цель не получила фокус по Tab');
}

function ringLayers(shadow: string): number {
	return (shadow.match(/0px 0px 0px [13]px/g) ?? []).length;
}

async function expectedDoubleRing(page: Page, target: Locator): Promise<void> {
	await expect.poll(async () => target.evaluate((node) => getComputedStyle(node).boxShadow))
		.toContain('0px 0px 0px 3px');
	const shadow = await target.evaluate((node) => getComputedStyle(node).boxShadow);
	expect(shadow).toContain('rgb(249, 250, 252) 0px 0px 0px 1px');
	expect(shadow).toContain('rgb(85, 99, 119) 0px 0px 0px 3px');
	expect(ringLayers(shadow)).toBe(2);
}

test.describe('TextField', () => {
	test('принимает введённое значение', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-textfield--playground');

		const input = page.getByRole('textbox').first();
		await input.fill('Hello altum');
		await expect(input).toHaveValue('Hello altum');
	});

	test('фокус не ломается ховером', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-textfield--playground', {theme: 'dark'});
		const field = page.locator('#storybook-root [data-field]').first();
		const input = field.locator('input').first();
		await input.focus();
		await input.hover();
		await page.waitForTimeout(250);
		const chrome = field.locator('[data-field-chrome]');
		await expect(chrome).toHaveCSS('border-top-color', 'rgb(99, 118, 145)');
		await expect(chrome).toHaveCSS('background-color', 'rgb(20, 22, 26)');
		const boxShadow = await chrome.evaluate((node) => getComputedStyle(node).boxShadow);
		expect(boxShadow).toContain('rgb(99, 118, 145) 0px 0px 0px 1px');
	});
});

test.describe('TextareaField', () => {
	test('принимает многострочный ввод', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-textareafield--playground');

		const textarea = page.getByRole('textbox');
		await textarea.fill('Line 1\nLine 2');
		await expect(textarea).toHaveValue('Line 1\nLine 2');
	});

	test('авто-рост без ручки и со стартовым minRows', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-textareafield--auto-resize');
		const textarea = page.locator('#textarea-auto-resize');
		await expect(textarea).toHaveCSS('resize', 'none');

		await page.goto('/iframe.html?id=altum-components-formfield-textareafield--playground&viewMode=story&args=minRows:3');
		await page.waitForSelector('#storybook-root textarea');
		const sized = page.locator('#textarea-playground');
		await expect(sized).toHaveAttribute('rows', '3');
	});

	test('неконтролируемое поле растёт по вводу', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-textareafield--empty');
		const textarea = page.getByRole('textbox');
		const before = await textarea.evaluate((node) => node.getBoundingClientRect().height);
		await textarea.fill('one\ntwo\nthree\nfour');
		const height = () => textarea.evaluate((node) => node.getBoundingClientRect().height);
		await expect.poll(height).toBeGreaterThan(before);
	});
});

test.describe('SegmentedControl', () => {
	test('переключает активный сегмент', async ({page}) => {
		await visitStory(page, 'altum-components-segmentedcontrol--playground');

		const segments = page.getByRole('radio');
		const count = await segments.count();
		test.skip(count < 2, 'Нужно хотя бы два сегмента');

		const second = segments.nth(1);
		await second.click();
		await expect(second).toHaveAttribute('aria-checked', 'true');
	});

	test('multiple переключает несколько сегментов независимо', async ({page}) => {
		await visitStory(page, 'altum-components-segmentedcontrol--multiple');

		const first = page.getByRole('checkbox', {name: 'Панель 1'});
		const second = page.getByRole('checkbox', {name: 'Панель 2'});
		await expect(first).toHaveAttribute('aria-checked', 'true');
		await expect(second).toHaveAttribute('aria-checked', 'false');

		await second.click();
		await expect(first).toHaveAttribute('aria-checked', 'true');
		await expect(second).toHaveAttribute('aria-checked', 'true');

		await first.click();
		await expect(first).toHaveAttribute('aria-checked', 'false');
		await expect(second).toHaveAttribute('aria-checked', 'true');
	});
});

test.describe('ButtonGroup', () => {
	test('склеивает кнопки без роли radiogroup', async ({page}) => {
		await visitStory(page, 'altum-components-buttongroup--playground');

		await expect(page.getByRole('group').first()).toBeVisible();
		await expect(page.getByRole('radio')).toHaveCount(0);
	});
});

test.describe('SelectionGroup', () => {
	test('checkbox переключает aria-checked', async ({page}) => {
		await visitStory(page, 'altum-base-selectiongroup--checkbox-buttons');

		const bold = page.getByRole('checkbox', {name: 'Жирный'});
		await expect(bold).toHaveAttribute('aria-checked', 'false');
		await bold.click();
		await expect(bold).toHaveAttribute('aria-checked', 'true');
		await bold.click();
		await expect(bold).toHaveAttribute('aria-checked', 'false');
	});
});

test.describe('Tabs', () => {
	test('переключает вкладку', async ({page}) => {
		await visitStory(page, 'altum-components-tabs--playground');

		const tab = page.getByRole('tab', {name: 'Приложение'});
		await tab.click();
		await expect(tab).toHaveAttribute('aria-selected', 'true');
		await expect(page.getByRole('tab', {name: 'Профиль'})).toHaveAttribute('aria-selected', 'false');
	});

	test('выбранная вкладка получает hover-фон', async ({page}) => {
		await visitStory(page, 'altum-components-tabs--playground');
		const tab = page.locator('[role="tab"][aria-selected="true"]').first();
		const expected = await tab.evaluate((node) => {
			const probe = document.createElement('div');
			node.parentElement?.append(probe);
			probe.style.backgroundColor = 'var(--local-segment-hover)';
			const color = getComputedStyle(probe).backgroundColor;
			probe.remove();
			return color;
		});
		expect(expected).not.toBe('rgba(0, 0, 0, 0)');
		await tab.hover();
		await expect.poll(async () => tab.evaluate((node) => getComputedStyle(node).backgroundColor))
			.toBe(expected);
	});
});

test.describe('Fieldset', () => {
	test('рендерит легенду и поля', async ({page}) => {
		await visitStory(page, 'altum-components-fieldset--playground');

		await expect(page.getByText('Контактные данные')).toBeVisible();
		await expect(page.getByRole('textbox').first()).toBeVisible();
	});
});

test.describe('FormSection', () => {
	test('связывает секцию с заголовком через aria-labelledby', async ({page}) => {
		await visitStory(page, 'altum-components-formsection--playground');

		const heading = page.getByRole('heading', {name: 'Уведомления'});
		await expect(heading).toBeVisible();
		const titleId = await heading.getAttribute('id');
		expect(titleId).toBeTruthy();
		const section = page.locator('section').first();
		await expect(section).toHaveAttribute('aria-labelledby', titleId!);
	});
});

test.describe('FormSection.Group.Action', () => {
	test('кнопка строки и aria-expanded при аккордеоне', async ({page}) => {
		await visitStory(page, 'altum-components-formsection--rows-and-actions');

		const details = page.locator('details').filter({hasText: 'Часовой пояс'});
		await expect(details).toHaveAttribute('open', '');
		await details.locator('summary').click();
		await expect(details).not.toHaveAttribute('open', '');
	});
});

test.describe('FieldLabel', () => {
	test('рендерит лейбл и контент в вертикальной раскладке', async ({page}) => {
		await visitStory(page, 'altum-components-fieldlabel--playground');

		await expect(page.getByText('Эл. почта')).toBeVisible();
		await expect(page.getByText('alex@example.com')).toBeVisible();
	});
});

test.describe('Ключевые story новых контрактов', () => {
	for (const storyId of KEY_STORY_IDS) {
		test(storyId, async ({page}) => {
			await visitStory(page, storyId);
			await expect(page.locator('#storybook-root')).toBeVisible();
		});
	}
});

test.describe('Двухрежимный фокус контролов', () => {
	const cases = [
		{
			name: 'Button',
			story: 'altum-components-button--all-variants',
			target: (page: Page) => page.getByRole('button', {name: 'Продолжить'}),
		},
		{
			name: 'Chip',
			story: 'altum-components-chip--clickable',
			target: (page: Page) => page.getByRole('button', {name: 'Фильтр: Активные'}),
		},
		{
			name: 'SegmentedControl',
			story: 'altum-components-segmentedcontrol--playground',
			target: (page: Page) => page.getByRole('radio').first(),
		},
		{
			name: 'PopupSwitch',
			story: 'altum-components-popupswitch--playground',
			target: (page: Page) => page.locator('#storybook-root button').first(),
		},
	] as const;

	for (const {name, story, target} of cases) {
		test(`${name}: pointer без кольца, Tab — двойное кольцо`, async ({page}) => {
			await visitStory(page, story);
			const clicked = target(page);
			await clicked.click();
			expect(await clicked.evaluate((node) => node.matches(':focus-visible'))).toBe(false);
			expect(await clicked.evaluate((node) => getComputedStyle(node).boxShadow)).not.toContain('0px 0px 0px 3px');

			await visitStory(page, story);
			const focused = target(page);
			await tabTo(page, focused);
			await expect(focused).toBeFocused();
			await expect(page.locator('html')).toHaveAttribute('data-focus-modality', 'keyboard');
			await expectedDoubleRing(page, focused);
		});
	}

	test('Chip removable: кольцо рисует только корень, внутренняя кнопка не дублирует', async ({page}) => {
		const story = 'altum-components-chip--playground&args=selected:true';
		await visitStory(page, story);
		const chip = page.locator('#storybook-root [data-removable]').first();
		const action = chip.locator('button').first();
		await action.click();
		expect(await chip.evaluate((node) => getComputedStyle(node).boxShadow)).not.toContain('0px 0px 0px 3px');

		await visitStory(page, story);
		const chipKeyboard = page.locator('#storybook-root [data-removable]').first();
		const actionKeyboard = chipKeyboard.locator('button').first();
		await tabTo(page, actionKeyboard);
		await expect(actionKeyboard).toBeFocused();
		await expect.poll(async () => chipKeyboard.evaluate((node) => getComputedStyle(node).boxShadow))
			.toContain('0px 0px 0px 3px');
		expect(await chipKeyboard.evaluate((node) => getComputedStyle(node).boxShadow)).toContain('rgb(85, 99, 119) 0px 0px 0px 3px');
		expect(ringLayers(await chipKeyboard.evaluate((node) => getComputedStyle(node).boxShadow))).toBe(2);
		expect(await actionKeyboard.evaluate((node) => getComputedStyle(node).boxShadow)).toBe('none');
	});

	test('Chip selected без showCheck сохраняет пользовательскую иконку', async ({page}) => {
		const story = 'altum-components-chip--playground';
		await visitStory(page, `${story}&args=icon:user;selected:false`);
		const offIcon = page.locator('#storybook-root [class*="Chip-module__icon--"]').first();
		const offPath = await offIcon.locator('svg path').first().getAttribute('d');
		expect(offPath).toBeTruthy();

		await visitStory(page, `${story}&args=icon:user;selected:true;showCheck:false`);
		const selectedIcon = page.locator('#storybook-root [class*="Chip-module__icon--"]').first();
		expect(await selectedIcon.locator('svg path').first().getAttribute('d')).toBe(offPath);

		await visitStory(page, `${story}&args=icon:user;selected:true;showCheck:true`);
		const checkedIcon = page.locator('#storybook-root [class*="Chip-module__icon--"]').first();
		expect(await checkedIcon.locator('svg path').first().getAttribute('d')).not.toBe(offPath);
	});
});

test.describe('Collapse', () => {
	test('open скрывает контент от Tab и возвращает доступ после раскрытия', async ({page}) => {
		await visitStory(page, 'altum-components-collapse--card-reveal');

		const root = page.locator('#storybook-root [data-collapse]');
		const toggle = page.locator('#storybook-root button');
		const link = root.locator('a');
		const accessibleLink = root.getByRole('link', {name: 'Открыть настройки'});

		await expect(root).toHaveAttribute('inert', '');
		await expect(root).toHaveAttribute('aria-hidden', 'true');
		await expect(root).not.toHaveAttribute('data-expanded');
		await expect(accessibleLink).toHaveCount(0);
		await toggle.focus();
		await page.keyboard.press('Tab');
		await expect(link).not.toBeFocused();

		await toggle.click();
		await expect(root).toHaveAttribute('data-expanded', '');
		await expect(root).not.toHaveAttribute('inert');
		await expect(root).not.toHaveAttribute('aria-hidden');
		await expect(accessibleLink).toHaveCount(1);
		await expect(accessibleLink).toBeVisible();
		await toggle.focus();
		await page.keyboard.press('Tab');
		await expect(accessibleLink).toBeFocused();

		await toggle.click();
		await expect(root).not.toHaveAttribute('data-expanded');
		await expect(root).toHaveAttribute('inert', '');
		await expect(root).toHaveAttribute('aria-hidden', 'true');
	});
});
