import {test, expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {visitStory} from '../helpers/storybook';

const scan = async (
	page: Parameters<typeof visitStory>[0],
	story: string,
	open?: (current: Parameters<typeof visitStory>[0]) => Promise<void>,
) => {
	await visitStory(page, story);
	await open?.(page);
	const results = await new AxeBuilder({page})
		.include('#storybook-root')
		.withTags(['wcag2a', 'wcag2aa'])
		.analyze();
	return results.violations.filter((violation) => violation.impact === 'critical' || violation.impact === 'serious');
};

test.describe('Axe: ключевые stories', () => {
	test('Modal', async ({page}) => {
		const violations = await scan(page, 'altum-components-modal--opened');
		expect(violations).toEqual([]);
	});

	test('Select в открытом состоянии', async ({page}) => {
		const violations = await scan(page, 'altum-components-formfield-select--playground', async (current) => {
			await current.getByRole('button', {name: /Город/i}).click();
		});
		expect(violations).toEqual([]);
	});

	test('Table', async ({page}) => {
		const violations = await scan(page, 'altum-components-table--playground');
		expect(violations).toEqual([]);
	});

	test('Tabs', async ({page}) => {
		const violations = await scan(page, 'altum-components-tabs--playground');
		expect(violations).toEqual([]);
	});

	test('FormSection', async ({page}) => {
		const violations = await scan(page, 'altum-components-formsection--playground');
		expect(violations).toEqual([]);
	});

	test('Notification', async ({page}) => {
		const violations = await scan(page, 'altum-components-notification--variants');
		expect(violations).toEqual([]);
	});

	for (const story of [
		'altum-examples-app-examples--sales-crm-console',
		'altum-examples-app-examples--support-desk-app',
		'altum-examples-app-examples--media-library-app',
		'altum-examples-app-examples--private-finance-app',
		'altum-examples-app-examples--smart-home-app',
		'altum-examples-app-examples--rivet-tables-app',
	]) {
		test(`App Examples: ${story}`, async ({page}) => {
			const violations = await scan(page, story);
			expect(violations).toEqual([]);
		});
	}
});
