import type {Locator, Page} from '@playwright/test';
import {test, expect} from '@playwright/test';
import {getVisualStoryIds} from '../helpers/load-stories';
import {visitStory, getStoryRoot} from '../helpers/storybook';

const storyIds = getVisualStoryIds();

/** Видимый `<dialog>` или popover. Пустой контейнер тостов тоже `:popover-open`, но не виден. */
async function visibleLayer(page: Page): Promise<Locator | null> {
	const candidates = [page.locator('dialog[open]'), page.locator(':popover-open')];
	for (const group of candidates) {
		const count = await group.count();
		for (let index = 0; index < count; index += 1) {
			const item = group.nth(index);
			if (await item.isVisible()) return item;
		}
	}
	return null;
}

const APP_EXAMPLE_STORY_IDS = [
	'altum-examples-app-examples--sales-crm-console',
	'altum-examples-app-examples--support-desk-app',
	'altum-examples-app-examples--media-library-app',
	'altum-examples-app-examples--private-finance-app',
	'altum-examples-app-examples--smart-home-app',
	'altum-examples-app-examples--rivet-tables-app',
];

test.describe('Визуальная регрессия — стори Storybook', () => {
	for (const storyId of storyIds) {
		test(`snapshot: ${storyId}`, async ({page}) => {
			await visitStory(page, storyId);
			const root = await visibleLayer(page) ?? await getStoryRoot(page);
			await expect(root).toHaveScreenshot(`${storyId}.png`, {
				fullPage: true,
			});
		});
	}

	for (const storyId of APP_EXAMPLE_STORY_IDS) {
		test(`snapshot App Examples: ${storyId}`, async ({page}) => {
			await visitStory(page, storyId);
			const root = await getStoryRoot(page);
			await expect(root).toHaveScreenshot(`${storyId}.png`, {
				fullPage: true,
			});
		});
	}
});
