import {test, expect, type Page} from '@playwright/test';
import {visitStory} from '../helpers/storybook';
import {MOBILE_MEDIA_QUERY} from '../../src/hooks/useMediaQuery';
import {REDUCED_MOTION_QUERY} from '../../src/hooks/usePrefersReducedMotion';

test.describe('media query constants', () => {
	test('брейкпоинты совпадают с публичным контрактом', () => {
		expect(MOBILE_MEDIA_QUERY).toBe('(max-width: 768px)');
		expect(REDUCED_MOTION_QUERY).toBe('(prefers-reduced-motion: reduce)');
	});
});

test.describe('useStickyChrome', () => {
	test('делит порог флага и прогресс заливки', async ({page}) => {
		await visitStory(page, 'altum-hooks-usestickychrome--task-list');
		const shell = page.getByTestId('chrome-shell');
		const scroll = page.getByTestId('chrome-scroll');
		const readProgress = () => scroll.evaluate((node) => (
			getComputedStyle(node).getPropertyValue('--demo-chrome-progress').trim()
		));

		await expect.poll(readProgress).toBe('0');
		await expect(shell).not.toHaveAttribute('data-workspace-scrolled');
		const size = await shell.evaluate((node) => (
			getComputedStyle(node).getPropertyValue('--demo-scrollbar-size').trim()
		));
		expect(size).toMatch(/^\d+px$/);

		await scroll.evaluate((node) => {
			node.scrollTop = 2;
		});
		await expect.poll(readProgress).not.toBe('0');
		await expect(shell).not.toHaveAttribute('data-workspace-scrolled');

		await scroll.evaluate((node) => {
			node.scrollTop = 80;
		});
		await expect(shell).toHaveAttribute('data-workspace-scrolled', '');
		const mid = Number(await readProgress());
		expect(mid).toBeGreaterThan(0);
		expect(mid).toBeLessThan(1);

		await scroll.evaluate((node) => {
			node.scrollTop = 120;
		});
		await expect.poll(readProgress).toBe('1');
	});
});

const queueInitialValues = {
	name: 'initial',
	count: 0,
	profile: {city: 'Initial'},
};

const queueBaseValues = {
	name: 'base',
	count: 10,
	profile: {city: 'Base'},
};

const runQueueAction = (page: Page, name: string) => (
	page.getByRole('button', {
		name,
		exact: true
	}).click()
);

const expectQueueState = async (page: Page, values: unknown, isDirty: boolean) => {
	await expect(page.getByTestId('form-queue-values')).toHaveText(JSON.stringify(values));
	await expect(page.getByTestId('form-queue-dirty')).toHaveText(String(isDirty));
};

test.describe('useForm', () => {
	test('показывает ошибку шаблона для неверного email', async ({page}) => {
		await visitStory(page, 'altum-hooks-useform--playground');
		const field = page.getByLabel(/Электронная почта/);
		await field.fill('not-an-email');
		await expect(page.getByText(/Неверный формат почты/)).toBeVisible();
	});

	test('показывает ошибку обязательности при очистке поля', async ({page}) => {
		await visitStory(page, 'altum-hooks-useform--playground');
		const field = page.getByLabel(/Электронная почта/);
		await field.fill('user@mail.ru');
		await field.fill('');
		await expect(page.getByText('Электронная почта обязательна для заполнения')).toBeVisible();
	});

	test('вложенное поле через FormProvider валидирует email', async ({page}) => {
		await visitStory(page, 'altum-hooks-useform--provider');
		const field = page.getByLabel(/Электронная почта/);
		await field.fill('not-an-email');
		await expect(page.getByText(/Неверный формат почты/)).toBeVisible();
	});

	test.describe('функциональная очередь', () => {
		test('reset(B) → setValue сохраняет B с next и подменяет baseline', async ({page}) => {
			await visitStory(page, 'altum-hooks-useform--functional-queue');
			await runQueueAction(page, 'reset(B) → setValue');
			await expectQueueState(page, {
				...queueBaseValues,
				name: 'next'
			}, true);

			await runQueueAction(page, 'reset()');
			await expectQueueState(page, queueBaseValues, false);
		});

		test('два functional setValues применяются последовательно без смены baseline', async ({page}) => {
			await visitStory(page, 'altum-hooks-useform--functional-queue');
			await runQueueAction(page, 'setValues ×2');
			await expectQueueState(page, {
				...queueInitialValues,
				name: 'first → second',
				count: 2,
			}, true);

			await runQueueAction(page, 'reset()');
			await expectQueueState(page, queueInitialValues, false);
		});

		test('setValues → reset() использует текущий baseline', async ({page}) => {
			await visitStory(page, 'altum-hooks-useform--functional-queue');
			await runQueueAction(page, 'reset(B)');
			await expectQueueState(page, queueBaseValues, false);

			await runQueueAction(page, 'setValues → reset()');
			await expectQueueState(page, queueBaseValues, false);
		});

		test('reset(B) → setValues через FormProvider стартует от B и считает dirty от B', async ({page}) => {
			await visitStory(page, 'altum-hooks-useform--provider-functional-queue');
			await runQueueAction(page, 'reset(B) → setValues');
			await expectQueueState(page, {
				...queueBaseValues,
				name: 'base → updated',
				count: 11,
			}, true);

			await runQueueAction(page, 'reset()');
			await expectQueueState(page, queueBaseValues, false);
		});

		test('setValues → reset(B) подменяет values и baseline на B', async ({page}) => {
			await visitStory(page, 'altum-hooks-useform--functional-queue');
			await runQueueAction(page, 'setValues → reset(B)');
			await expectQueueState(page, queueBaseValues, false);

			await runQueueAction(page, 'setValue');
			await expectQueueState(page, {
				...queueBaseValues,
				name: 'changed'
			}, true);
			await runQueueAction(page, 'reset()');
			await expectQueueState(page, queueBaseValues, false);
		});

		test('structurally equal копия после reset(B) не делает форму dirty', async ({page}) => {
			await visitStory(page, 'altum-hooks-useform--functional-queue');
			await runQueueAction(page, 'reset(B) → equal setValues');
			await expectQueueState(page, queueBaseValues, false);
		});
	});
});

test.describe('useFormSummary', () => {
	test('показывает итог ошибок и фокусирует первое невалидное поле', async ({page}) => {
		await visitStory(page, 'altum-hooks-useform--summary');
		await page.getByRole('button', {name: 'Отправить'}).click();
		await expect(page.getByText('Ошибок: 2')).toBeVisible();
		await expect(page.getByLabel('Имя')).toBeFocused();
	});
});
