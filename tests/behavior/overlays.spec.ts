import {test, expect} from '@playwright/test';
import {visitStory} from '../helpers/storybook';

test.describe('Modal', () => {
	test('открывает диалог и блокирует взаимодействие с фоном', async ({page}) => {
		await visitStory(page, 'altum-test-interaction--modal-blocks-background');

		await page.getByTestId('open-modal').click();
		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();
		await expect(dialog).toContainText('Тестовая модалка');

		const bgButton = page.getByTestId('bg-button');
		const box = await bgButton.boundingBox();
		expect(box).not.toBeNull();
		if (box) {
			await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
		}
		await expect(page.getByTestId('bg-clicks')).toHaveText('0');
	});

	test('закрывается кнопкой футера в playground-стори', async ({page}) => {
		await visitStory(page, 'altum-components-modal--playground');

		await page.getByRole('button', {name: /Показать диалог/i}).click();
		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();

		await page.getByRole('contentinfo').getByRole('button', {name: /Закрыть/i}).click();
		await expect(dialog).toBeHidden();
	});

	test('закрывается по Escape', async ({page}) => {
		await visitStory(page, 'altum-components-modal--playground');

		await page.getByRole('button', {name: /Показать диалог/i}).click();
		await expect(page.getByRole('dialog')).toBeVisible();

		await page.keyboard.press('Escape');
		await expect(page.getByRole('dialog')).toBeHidden();
	});

	/** После закрытия страница должна получать клики (без призрачного scrim). */
	test('отдаёт клики после закрытия по Escape', async ({page}) => {
		await visitStory(page, 'altum-test-interaction--modal-blocks-background');

		await page.getByTestId('open-modal').click();
		await expect(page.getByRole('dialog')).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(page.getByRole('dialog')).toBeHidden({timeout: 3000});

		const bgButton = page.getByTestId('bg-button');
		await bgButton.click();
		await expect(page.getByTestId('bg-clicks')).toHaveText('1');
	});

	test('Header.Title задаёт автоматическое accessible name', async ({page}) => {
		await visitStory(page, 'altum-components-modal--opened');
		const dialog = page.getByRole('dialog', {name: 'Системное оповещение'});
		await expect(dialog).toBeVisible();
		await expect(dialog).toHaveAttribute('aria-labelledby', /.+/);
		await expect(dialog).not.toHaveAttribute('aria-label');
	});

	test('явный aria-label имеет приоритет над Header.Title', async ({page}) => {
		await visitStory(page, 'altum-components-modal--explicit-label');
		const dialog = page.getByRole('dialog', {name: 'Явное имя диалога'});
		await expect(dialog).toBeVisible();
		await expect(dialog).not.toHaveAttribute('aria-labelledby');
	});

	test('явный aria-labelledby имеет приоритет над найденным Header.Title', async ({page}) => {
		await visitStory(page, 'altum-components-modal--explicit-labelled-by');
		const dialog = page.getByRole('dialog', {name: 'Явное имя через aria-labelledby'});
		await expect(dialog).toBeVisible();
		await expect(dialog).toHaveAttribute('aria-labelledby', 'explicit-modal-name');
	});

	test('без title сохраняется локализованный fallback', async ({page}) => {
		await visitStory(page, 'altum-components-modal--without-title');
		await expect(page.getByRole('dialog', {name: 'Диалог'})).toBeVisible();
	});

	test('form вокруг Body и Footer сохраняет отступы и sticky-футер', async ({page}) => {
		await visitStory(page, 'altum-components-modal--form-footer');
		await page.getByRole('button', {name: 'Редактировать'}).click();

		const form = page.locator('dialog[open] form');
		await expect(form).toBeVisible();

		const geometry = await form.evaluate((node) => {
			const read = (element: HTMLElement) => {
				const style = getComputedStyle(element);
				return {
					paddingTop: parseFloat(style.paddingTop),
					paddingRight: parseFloat(style.paddingRight),
					paddingBottom: parseFloat(style.paddingBottom),
					paddingLeft: parseFloat(style.paddingLeft),
					position: style.position,
				};
			};
			const body = node.querySelector<HTMLElement>(':scope > :first-child');
			const footer = node.querySelector<HTMLElement>(':scope > :last-child');
			if (!body || !footer) throw new Error('Modal form children are missing');
			const formStyle = getComputedStyle(node);
			return {
				display: formStyle.display,
				flexDirection: formStyle.flexDirection,
				gap: parseFloat(formStyle.rowGap) || 0,
				body: read(body),
				footer: read(footer),
			};
		});

		expect(geometry.display).toBe('flex');
		expect(geometry.flexDirection).toBe('column');
		expect(geometry.gap).toBe(0);
		expect(geometry.body.paddingTop).toBe(12);
		expect(geometry.body.paddingRight).toBe(24);
		expect(geometry.body.paddingBottom).toBe(20);
		expect(geometry.body.paddingLeft).toBe(24);
		expect(geometry.footer.paddingTop).toBe(12);
		expect(geometry.footer.paddingRight).toBe(24);
		expect(geometry.footer.paddingBottom).toBe(20);
		expect(geometry.footer.paddingLeft).toBe(24);
		expect(geometry.footer.position).toBe('sticky');
	});
});

test.describe('Sheet', () => {
	test('открывается из playground', async ({page}) => {
		await visitStory(page, 'altum-components-sheet--playground');

		await page.getByRole('button').first().click();
		await expect(page.getByRole('dialog')).toBeVisible();
	});

	test('без backdrop прижат к нижнему краю viewport', async ({page}) => {
		await visitStory(page, 'altum-components-sheet--with-controls');

		await page.getByRole('button', {name: 'Фильтры'}).click();
		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();

		const box = await dialog.boundingBox();
		const viewport = page.viewportSize();
		expect(box).toBeTruthy();
		expect(viewport).toBeTruthy();
		expect(box!.y).toBeGreaterThan(viewport!.height / 2);
		expect(box!.y + box!.height).toBeGreaterThan(viewport!.height - 8);
	});
});

test.describe('Tooltip', () => {
	test('показывается при наведении', async ({page}) => {
		await visitStory(page, 'altum-components-tooltip--playground');

		const trigger = page.getByRole('button', {name: 'Наведи на меня'});
		await trigger.hover();
		await expect(page.getByText('Полезная подсказка сверху')).toBeVisible({timeout: 5000});
	});

	/** Быстрое наведение по стеку не должно оставлять несколько нарисованных подсказок. */
	test('оставляет не больше одной подсказки в стеке иконок', async ({page}) => {
		await visitStory(page, 'altum-components-tooltip--icon-stack-mutex');

		const home = page.getByRole('button', {name: 'Главная'});
		const search = page.getByRole('button', {name: 'Поиск'});
		const settings = page.getByRole('button', {name: 'Настройки'});

		await home.hover();
		await expect(page.getByRole('tooltip')).toHaveCount(1, {timeout: 3000});

		await search.hover();
		await page.waitForTimeout(80);
		await expect(page.getByRole('tooltip')).toHaveCount(1);

		await settings.hover();
		await page.waitForTimeout(80);
		await expect(page.getByRole('tooltip')).toHaveCount(1);
		await expect(page.getByRole('tooltip')).toContainText('Настройки');
	});

	/** Вложенный Tooltip: курсор на крестике не показывает пузырь пилюли. */
	test('во вложенном якоре виден только один пузырь', async ({page}) => {
		await visitStory(page, 'altum-components-tooltip--nested-clear-in-pill');

		const clear = page.getByRole('button', {name: 'Сбросить'});
		await clear.hover();
		await expect(page.getByRole('tooltip')).toHaveCount(1, {timeout: 3000});
		await expect(page.getByRole('tooltip')).toHaveText('Сбросить');

		const pill = page.getByRole('button', {name: 'Сегодня'});
		await pill.hover();
		await expect(page.getByRole('tooltip')).toHaveCount(1, {timeout: 3000});
		await expect(page.getByRole('tooltip')).toHaveText('Дата');
	});
});

test.describe('Modal scroll lock', () => {
	test('не даёт прокручивать фон и возвращает прокрутку после закрытия', async ({page}) => {
		await visitStory(page, 'altum-test-interaction--modal-scroll-lock');

		await page.getByTestId('open-modal').click();
		await expect(page.getByRole('dialog')).toBeVisible();

		const locked = await page.evaluate(() => ({
			scrollY: window.scrollY,
			overflow: getComputedStyle(document.documentElement).overflow,
			scrollbarGutter: getComputedStyle(document.documentElement).getPropertyValue('scrollbar-gutter'),
			inlineHtmlOverflow: document.documentElement.style.overflow,
			inlineBodyPaddingRight: document.body.style.paddingRight,
		}));
		expect(locked.overflow).toBe('hidden');
		expect(locked.scrollbarGutter).toBe('stable');
		expect(locked.inlineHtmlOverflow).toBe('');
		expect(locked.inlineBodyPaddingRight).toBe('');

		await page.mouse.move(450, 350);
		await page.mouse.wheel(0, 800);
		await page.waitForTimeout(200);
		expect(await page.evaluate(() => window.scrollY)).toBe(locked.scrollY);

		await page.keyboard.press('Escape');
		await expect(page.getByRole('dialog')).toBeHidden();

		expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).not.toBe('hidden');
		expect(await page.evaluate(() => ({
			overflow: document.documentElement.style.overflow,
			paddingRight: document.body.style.paddingRight,
		}))).toEqual({
			overflow: '',
			paddingRight: '',
		});

		await page.mouse.wheel(0, -400);
		await page.waitForTimeout(200);
		expect(await page.evaluate(() => window.scrollY)).toBeLessThan(locked.scrollY);
	});
});
