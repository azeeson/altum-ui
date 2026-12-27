import {test, expect} from '@playwright/test';
import {visitStory} from '../helpers/storybook';

const stories = [
	'altum-examples-app-examples--sales-crm-console',
	'altum-examples-app-examples--support-desk-app',
	'altum-examples-app-examples--media-library-app',
	'altum-examples-app-examples--private-finance-app',
	'altum-examples-app-examples--smart-home-app',
	'altum-examples-app-examples--rivet-tables-app',
];

test.describe('App Examples mobile overflow', () => {
	for (const story of stories) {
		test(story, async ({page}) => {
			await page.setViewportSize({
				width: 390,
				height: 844
			});
			await visitStory(page, story);
			const overflow = await page.evaluate(() => ({
				scroll: document.documentElement.scrollWidth,
				client: document.documentElement.clientWidth,
			}));
			expect(overflow.scroll, story).toBeLessThanOrEqual(overflow.client + 1);
		});
	}
});
