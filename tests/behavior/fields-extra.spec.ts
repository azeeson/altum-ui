import {test, expect, type Locator, type Page} from '@playwright/test';
import {visitStory} from '../helpers/storybook';

const WHEEL_STORY = 'altum-components-wheeltimepicker--compact-loop';
const WHEEL_CHANGES = 'wheel-time-picker-changes';
const WHEEL_VALUE = 'wheel-time-picker-value';

type WheelWindow = Window & {
	__wheelScrollBehaviors?: Array<ScrollBehavior | undefined>;
};

async function selectWheelOption(option: Locator, touch: boolean) {
	if (touch) await option.tap();
	else await option.click();
}

async function expectWheelChanges(page: Page, values: Array<{
	hours: number;
	minutes: number
}>) {
	await expect(page.getByTestId(WHEEL_CHANGES)).toHaveText(JSON.stringify(values));
}

test.describe('TextField', () => {
	test('floating-поля держат компактную шкалу 36 / 42 / 48', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-textfield--sizes');
		const heights = await page.locator('[data-field-chrome]').evaluateAll((nodes) => (
			nodes.map((node) => node.getBoundingClientRect().height)
		));
		expect(heights).toEqual([36, 42, 48]);
	});
});

test.describe('PasswordField', () => {
	test('принимает введённый пароль', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-passwordfield--playground');
		const input = page.getByRole('textbox', {name: 'Пароль'});
		await input.fill('Secret123');
		await expect(input).toHaveValue('Secret123');
	});
});

test.describe('SearchField', () => {
	test('принимает поисковый запрос', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-searchfield--playground');
		const input = page.getByRole('searchbox').or(page.getByRole('textbox')).first();
		await input.fill('tasks');
		await expect(input).toHaveValue('tasks');
	});
});

test.describe('NumberField', () => {
	test('увеличивает значение спин-контролом', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-numberfield--playground');
		const input = page.getByRole('spinbutton').or(page.getByRole('textbox')).first();
		await expect(input).toHaveValue(/10/);
		await page.getByRole('button', {name: /Увеличить|Increase|Plus|\+/i}).click();
		await expect(input).toHaveValue(/11/);
	});

	test('задаёт компактные gaps между степперами для sm/md/lg', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-numberfield--sizes');
		const fields = page.locator('[data-field]');
		for (const [index, gap] of [6, 8, 8].entries()) {
			const geometry = await fields.nth(index).evaluate((field) => {
				const decrement = field.querySelector('button[aria-label="Уменьшить"]');
				const increment = field.querySelector('button[aria-label="Увеличить"]');
				if (!decrement || !increment || decrement.parentElement !== increment.parentElement) {
					throw new Error('NumberField steppers are incomplete');
				}
				const decrementRect = decrement.getBoundingClientRect();
				const incrementRect = increment.getBoundingClientRect();
				return {
					gap: getComputedStyle(decrement.parentElement!).columnGap,
					distance: incrementRect.left - decrementRect.right,
				};
			});
			expect(geometry.gap).toBe(`${gap}px`);
			expect(geometry.distance).toBe(gap);
		}
	});

	test('очищает значение с первого клика по крестику', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-numberfield--with-clear');
		const input = page.getByRole('spinbutton').or(page.getByRole('textbox')).first();
		await expect(input).toHaveValue('10');
		await page.getByRole('button', {name: /Очистить|Clear/i}).click();
		await expect(input).toHaveValue('');
	});
});

test.describe('PinInput', () => {
	test('принимает цифры по ячейкам', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-pininput--playground');
		const cells = page.locator('input:not([type="hidden"])');
		await expect(cells.first()).toBeVisible();
		expect(await cells.count()).toBeGreaterThanOrEqual(4);
		await cells.first().click();
		await page.keyboard.type('1234');
		await expect(cells.first()).toHaveValue('1');
		await expect(cells.nth(1)).toHaveValue('2');
	});

	test('ошибка на ячейке, delete и края фокуса', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-pininput--states');
		const invalid = page.getByRole('textbox', {name: /Цифра|Digit/}).first();
		await expect(invalid).toHaveAttribute('aria-invalid', 'true');
		await expect(page.getByText('Неверный код')).toHaveCount(1);

		await visitStory(page, 'altum-components-formfield-pininput--playground');
		const cells = page.locator('input:not([type="hidden"])');
		await cells.first().click();
		await page.keyboard.type('12');
		await cells.nth(1).focus();
		await page.keyboard.press('Delete');
		await expect(cells.nth(1)).toHaveValue('');
		await page.keyboard.press('Home');
		await expect(cells.first()).toBeFocused();
		await page.keyboard.press('End');
		await expect(cells.nth(5)).toBeFocused();
	});

	test('вставка ставит фокус после хвоста, цифра по центру', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-pininput--playground');
		const cells = page.locator('input:not([type="hidden"])');
		await cells.first().evaluate((input) => {
			const data = new DataTransfer();
			data.setData('text/plain', '12');
			input.dispatchEvent(new ClipboardEvent('paste', {
				bubbles: true,
				cancelable: true,
				clipboardData: data,
			}));
		});
		await expect(cells.nth(0)).toHaveValue('1');
		await expect(cells.nth(1)).toHaveValue('2');
		await expect(cells.nth(2)).toBeFocused();
		await expect(cells.first()).toHaveCSS('text-align', 'center');
		await expect(cells.first()).toHaveAttribute('maxlength', '1');
	});
});

test.describe('Slider', () => {
	test('нативный range двигает ползунок и обновляет aria-valuenow с клавиатуры', async ({page}) => {
		await visitStory(page, 'altum-components-slider--playground');
		const thumb = page.getByRole('slider').first();
		await expect(thumb).toBeVisible();
		await expect(thumb).toHaveAttribute('type', 'range');
		const before = await thumb.getAttribute('aria-valuenow');
		await thumb.focus();
		await page.keyboard.press('ArrowRight');
		const after = await thumb.getAttribute('aria-valuenow');
		expect(Number(after)).toBeGreaterThan(Number(before));
	});

	test('readOnly сохраняет значение и использует aria-readonly', async ({page}) => {
		await visitStory(page, 'altum-components-slider--states');
		const readOnly = page.getByRole('slider').nth(1);
		await expect(readOnly).toHaveAttribute('aria-readonly', 'true');
		await expect(readOnly).not.toHaveAttribute('disabled');
		const before = await readOnly.getAttribute('aria-valuenow');
		await readOnly.focus();
		await page.keyboard.press('ArrowRight');
		await expect(readOnly).toHaveAttribute('aria-valuenow', before!);
	});
});

test.describe('DateField', () => {
	test('открывает сетку календаря', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-datefield--playground');
		await page.getByRole('textbox').click();
		await expect(page.getByRole('grid')).toBeVisible({timeout: 5000});
	});

	test('открывает календарь по клику без повторного переключения', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-datefield--playground');
		const input = page.getByRole('textbox').first();
		const box = await input.boundingBox();
		expect(box).not.toBeNull();
		if (!box) return;

		await page.evaluate(() => {
			const control = document.querySelector('input[data-field-control]');
			const targetId = control?.getAttribute('popovertarget');
			const panel = targetId ? document.getElementById(targetId) : null;
			const states: string[] = [];
			(window as unknown as {__dateFieldToggleStates?: string[]}).__dateFieldToggleStates = states;
			panel?.addEventListener('beforetoggle', (event) => {
				states.push((event as ToggleEvent).newState);
			});
		});

		await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		await page.mouse.down();
		await page.waitForTimeout(80);
		await page.mouse.up();

		await expect(page.getByRole('grid')).toBeVisible({timeout: 5000});
		const states = await page.evaluate(
			() => (window as unknown as {__dateFieldToggleStates?: string[]}).__dateFieldToggleStates,
		);
		expect(states).toEqual(['open']);
	});

	test('открывает календарь при переходе фокусом с клавиатуры', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-datefield--playground');
		await page.keyboard.press('Tab');
		await expect(page.getByRole('textbox').first()).toBeFocused();
		await expect(page.getByRole('grid')).toBeVisible({timeout: 5000});
	});

	test('сразу обновляет поле после выбора даты в календаре', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-datefield--playground');
		const input = page.getByRole('textbox').first();
		await input.click();
		const grid = page.getByRole('grid');
		await expect(grid).toBeVisible({timeout: 5000});
		await grid.locator('button', {hasText: /^16$/}).click();
		await expect(input).toHaveValue('16.09.2026');
		await expect(grid).toBeHidden();
	});
});

test.describe('DateRangeField', () => {
	test('в layout="single" сразу показывает обе выбранные даты в поле ввода', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-daterangefield--playground');
		const input = page.getByRole('textbox').first();
		await input.click();
		const grid = page.getByRole('grid');
		await expect(grid).toBeVisible({timeout: 5000});
		const buttons = grid.locator('button');
		await buttons.nth(10).click();
		await expect(input).toHaveValue(/^\d{2}\.\d{2}\.\d{4} — $/);
		await buttons.nth(21).click();
		await expect(input).toHaveValue(/^\d{2}\.\d{2}\.\d{4} — \d{2}\.\d{2}\.\d{4}$/);
		await expect(grid).toBeHidden();
	});
});

test.describe('TimeField', () => {
	test('открывает списки часов и минут', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-timefield--playground');
		await page.getByRole('textbox').click();
		await expect(page.getByRole('listbox').first()).toBeVisible({timeout: 5000});
	});

	test('клик по часу обновляет поле и не закрывает попап', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-timefield--playground');
		const input = page.getByRole('textbox');
		await input.click();
		const hours = page.getByRole('listbox', {name: /Часы|Hours/i});
		await expect(hours).toBeVisible({timeout: 5000});
		await hours.getByRole('option', {name: '09'}).click();
		await expect(input).toHaveValue('09:00');
		await expect(hours).toBeVisible();
		await expect(page.getByRole('listbox', {name: /Минуты|Minutes/i})).toBeVisible();
	});

	test('25:99 остаётся видимым с доступной ошибкой, 23:59 очищает её', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-timefield--playground');
		const input = page.getByRole('textbox');
		await input.fill('25:99');
		await input.blur();
		await expect(input).toHaveValue('25:99');
		await expect(input).toHaveAttribute('aria-invalid', 'true');
		const error = page.getByText('Введите время в диапазоне 00:00–23:59');
		await expect(error).toBeVisible();
		const errorId = await error.getAttribute('id');
		expect(errorId).toBeTruthy();
		await expect(input).toHaveAttribute('aria-describedby', errorId!);
		await input.fill('23:59');
		await input.blur();
		await expect(input).toHaveValue('23:59');
		await expect(input).not.toHaveAttribute('aria-invalid', 'true');
		await expect(error).toHaveCount(0);
	});
});

for (const {name, touch} of [
	{
		name: 'desktop',
		touch: false
	},
	{
		name: 'Chromium touch',
		touch: true
	},
] as const) {
	test.describe(`WheelTimePicker — ${name}`, () => {
		test.use({
			hasTouch: touch,
			isMobile: touch,
			viewport: touch ? {
				width: 390,
				height: 844
			} : {
				width: 900,
				height: 700
			},
		});

		test('инициализирует 09:30 и задаёт compact 108px вместо regular 180px', async ({page}) => {
			await visitStory(page, WHEEL_STORY);
			const hours = page.getByRole('listbox', {name: /Часы|Hours/i});
			const minutes = page.getByRole('listbox', {name: /Минуты|Minutes/i});
			await expect(page.getByTestId(WHEEL_VALUE)).toHaveText('09:30');
			await expect(hours.locator('button[aria-selected="true"]')).toHaveAttribute('data-index', '57');
			await expect(minutes.locator('button[aria-selected="true"]')).toHaveAttribute('data-index', '150');
			expect(await hours.evaluate((el) => el.clientHeight)).toBe(108);

			await visitStory(page, `${WHEEL_STORY}&args=compact:false`);
			expect(await hours.evaluate((el) => el.clientHeight)).toBe(180);
		});

		test('выбирает соседний час кликом или tap', async ({page}) => {
			await visitStory(page, WHEEL_STORY);
			const hours = page.getByRole('listbox', {name: /Часы|Hours/i});
			await selectWheelOption(hours.locator('button[data-index="58"]'), touch);
			await expect(page.getByTestId(WHEEL_VALUE)).toHaveText('10:30');
			await expect(hours.locator('button[aria-selected="true"]')).toHaveAttribute('data-index', '58');
		});

		test('loop переносит выбор через границы 00–23 в обе стороны', async ({page}) => {
			await visitStory(page, WHEEL_STORY);
			const hours = page.getByRole('listbox', {name: /Часы|Hours/i});
			await hours.evaluate((el) => {
				el.dispatchEvent(new WheelEvent('wheel', {bubbles: true}));
				el.scrollTop = 48 * 36;
				el.dispatchEvent(new Event('scroll'));
			});
			await expect(page.getByTestId(WHEEL_VALUE)).toHaveText('00:30');

			await selectWheelOption(hours.locator('button[data-index="47"]'), touch);
			await expect(page.getByTestId(WHEEL_VALUE)).toHaveText('23:30');
			await expect(hours.locator('button[aria-selected="true"]')).toHaveAttribute('data-index', '71');
			await expect.poll(() => hours.evaluate((el) => el.scrollTop)).toBe(71 * 36);

			await selectWheelOption(hours.locator('button[data-index="72"]'), touch);
			await expect(page.getByTestId(WHEEL_VALUE)).toHaveText('00:30');
			await expect(hours.locator('button[aria-selected="true"]')).toHaveAttribute('data-index', '48');
			await expect.poll(() => hours.evaluate((el) => el.scrollTop)).toBe(48 * 36);
		});

		test('minuteStep=5 показывает только кратные пяти минуты и применяет выбор', async ({page}) => {
			await visitStory(page, `${WHEEL_STORY}&args=minuteStep:5`);
			const minutes = page.getByRole('listbox', {name: /Минуты|Minutes/i});
			await expect(minutes.getByRole('option', {
				name: '05',
				exact: true
			}).first()).toBeVisible();
			await expect(minutes.getByRole('option', {
				name: '06',
				exact: true
			})).toHaveCount(0);
			await selectWheelOption(minutes.getByRole('option', {
				name: '45',
				exact: true
			}).first(), touch);
			await expect(page.getByTestId(WHEEL_VALUE)).toHaveText('09:45');
			await expectWheelChanges(page, [
				{
					hours: 9,
					minutes: 45
				}
			]);
		});
	});
}

test.describe('WheelTimePicker — desktop timing and keyboard', () => {
	test('loop плавно переносит быструю прокрутку через границу 00–23', async ({page}) => {
		await visitStory(page, `${WHEEL_STORY}&args=compact:false`);
		const hours = page.getByRole('listbox', {name: /Часы|Hours/i});
		const box = await hours.boundingBox();
		expect(box).not.toBeNull();
		if (!box) return;

		await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		for (let i = 0; i < 16; i += 1) {
			await page.mouse.wheel(0, -150);
			await page.waitForTimeout(16);
		}
		await page.waitForTimeout(350);

		const selectedIndex = Number(
			await hours.locator('button[aria-selected="true"]').getAttribute('data-index'),
		);
		expect(selectedIndex).toBeGreaterThanOrEqual(48);
		expect(selectedIndex).toBeLessThan(72);
		const scrollTop = await hours.evaluate((el) => el.scrollTop);
		expect(Math.abs(scrollTop - selectedIndex * 36)).toBeLessThanOrEqual(1);
	});

	test('reduced motion использует auto вместо smooth и синхронно завершает далёкий click', async ({page}) => {
		await page.emulateMedia({reducedMotion: 'reduce'});
		await page.addInitScript(() => {
			(window as WheelWindow).__wheelScrollBehaviors = [];
		});
		await visitStory(page, `${WHEEL_STORY}&args=compact:false`);
		const hours = page.getByRole('listbox', {name: /Часы|Hours/i});
		await hours.evaluate((scroller) => {
			const original = scroller.scrollTo.bind(scroller);
			Object.defineProperty(scroller, 'scrollTo', {
				configurable: true,
				value: (options: ScrollToOptions) => {
					(window as WheelWindow).__wheelScrollBehaviors?.push(options.behavior);
					original(options);
				},
			});
		});

		/* DOM-click: тест про scroll behavior и синхронный settle, а не про hit-testing. */
		await hours.locator('button[data-index="59"]').evaluate((button) => (button as HTMLElement).click());
		expect(await page.getByTestId(WHEEL_VALUE).textContent()).toBe('11:30');
		expect(await hours.evaluate((el) => el.scrollTop)).toBe(59 * 36);
		await expect(hours.locator('button[aria-selected="true"]')).toHaveAttribute('data-index', '59');
		expect(await page.evaluate(() => (window as WheelWindow).__wheelScrollBehaviors)).toEqual(['auto']);
	});

	test('controlled 14:32 при minuteStep=5 не нормализуется автоматически', async ({page}) => {
		await visitStory(page, 'altum-components-wheeltimepicker--minute-step');
		const minutes = page.getByRole('listbox', {name: /Минуты|Minutes/i});
		await expect(page.getByTestId(WHEEL_VALUE)).toHaveText('14:32');
		await expect(minutes.locator('button[aria-selected="true"]')).toHaveCount(0);
		await page.waitForTimeout(250);
		await expect(page.getByTestId(WHEEL_VALUE)).toHaveText('14:32');
	});

	test('loop сохраняет дробную позицию при переносе в центральную копию', async ({page}) => {
		await visitStory(page, WHEEL_STORY);
		const hours = page.getByRole('listbox', {name: /Часы|Hours/i});
		const fractional = await hours.evaluate((el) => {
			el.dispatchEvent(new WheelEvent('wheel', {bubbles: true}));
			el.style.scrollSnapType = 'none';
			el.scrollTop = 3 * 36 + 13;
			el.dispatchEvent(new Event('scroll'));
			const result = {
				top: el.scrollTop,
				remainder: el.scrollTop % 36
			};
			el.style.scrollSnapType = '';
			return result;
		});
		expect(fractional).toEqual({
			top: 51 * 36 + 13,
			remainder: 13
		});
		await expect(page.getByTestId(WHEEL_VALUE)).toHaveText('03:30');
		await expect(hours.locator('button[aria-selected="true"]')).toHaveAttribute('data-index', '51');
		await expect.poll(() => hours.evaluate((el) => el.scrollTop)).toBe(51 * 36);
	});

	test('external value во время settle не заменяется отложенным значением колеса', async ({page}) => {
		await visitStory(page, 'altum-components-wheeltimepicker--external-sync&args=loop:true');
		const hours = page.getByRole('listbox', {name: /Часы|Hours/i});
		await hours.evaluate((el) => {
			el.dispatchEvent(new WheelEvent('wheel', {bubbles: true}));
			el.scrollTop = 58 * 36;
			el.dispatchEvent(new Event('scroll'));
		});
		await page.getByRole('button', {
			name: '00:00',
			exact: true
		}).evaluate((button: HTMLButtonElement) => {
			button.click();
		});
		await expect(page.getByTestId(WHEEL_VALUE)).toHaveText('00:00');
		await page.waitForTimeout(250);
		await expect(page.getByTestId(WHEEL_VALUE)).toHaveText('00:00');
		await expect(hours.locator('button[aria-selected="true"]')).toHaveAttribute('data-index', '48');
		await expect.poll(() => hours.evaluate((el) => el.scrollTop)).toBe(48 * 36);
	});
});

test.describe('AutocompleteField', () => {
	test('открывает список по клику без повторного переключения', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-autocompletefield--playground');
		const input = page.getByRole('combobox').first();
		const box = await input.boundingBox();
		expect(box).not.toBeNull();
		if (!box) return;

		await page.evaluate(() => {
			const control = document.querySelector('input[role="combobox"]');
			const targetId = control?.getAttribute('popovertarget');
			const panel = targetId ? document.getElementById(targetId) : null;
			const states: string[] = [];
			(window as unknown as {__autocompleteToggleStates?: string[]}).__autocompleteToggleStates = states;
			panel?.addEventListener('beforetoggle', (event) => {
				states.push((event as ToggleEvent).newState);
			});
		});

		await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		await page.mouse.down();
		await page.waitForTimeout(80);
		await page.mouse.up();

		await expect(page.getByRole('listbox')).toBeVisible({timeout: 5000});
		await expect(input).toHaveAttribute('aria-expanded', 'true');
		const states = await page.evaluate(
			() => (window as unknown as {__autocompleteToggleStates?: string[]}).__autocompleteToggleStates,
		);
		expect(states).toEqual(['open']);
	});

	test('открывает список при переходе фокусом с клавиатуры', async ({page}) => {
		await visitStory(page, 'altum-components-formfield-autocompletefield--playground');
		await page.keyboard.press('Tab');
		await expect(page.getByRole('combobox').first()).toBeFocused();
		await expect(page.getByRole('listbox')).toBeVisible({timeout: 5000});
	});
});

test.describe('Switch', () => {
	test('переключает состояние checked', async ({page}) => {
		await visitStory(page, 'altum-components-switch--playground');
		const control = page.getByRole('switch').first();
		const wasChecked = await control.isChecked();
		await page.getByText('Включить тёмный режим').click();
		if (wasChecked) {
			await expect(control).not.toBeChecked();
		} else {
			await expect(control).toBeChecked();
		}
	});
});

test.describe('SelectionGroup', () => {
	test('выбирает элемент', async ({page}) => {
		await visitStory(page, 'altum-base-selectiongroup--playground');
		const week = page.getByRole('radio', {name: 'Неделя'});
		await week.click();
		await expect(week).toHaveAttribute('aria-checked', 'true');
	});
});
