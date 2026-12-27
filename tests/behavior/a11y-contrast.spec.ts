import {test, expect} from '@playwright/test';
import {contrastRatio, parseColor} from '../helpers/contrast';
import {visitStory} from '../helpers/storybook';

test.describe('A11y: контраст и disabled-состояния', () => {
	test('Badge solid danger в dark имеет контраст ≥ 4.5:1', async ({page}) => {
		await visitStory(page, 'altum-components-badge--playground&args=appearance:solid', {theme: 'dark'});
		const badge = page.locator('#storybook-root [data-appearance="solid"][data-tone="danger"]').first();
		await expect(badge).toBeVisible();
		const {color, background} = await badge.evaluate((node) => {
			const style = getComputedStyle(node);
			return {
				color: style.color,
				background: style.backgroundColor,
			};
		});
		const ratio = contrastRatio(parseColor(color), parseColor(background));
		expect(ratio, `Badge solid danger: ${color} на ${background}`).toBeGreaterThanOrEqual(4.5);
	});

	test('disabled secondary Button не рисует рамку', async ({page}) => {
		await visitStory(page, 'altum-components-button--playground&args=tone:neutral;appearance:outline;disabled:true');
		const button = page.locator('#storybook-root button').first();
		await expect(button).toBeDisabled();
		await expect(button).toHaveAttribute('data-appearance', 'outline');
		await expect(button).toHaveAttribute('data-tone', 'neutral');
		await expect(button).toHaveCSS('border-top-width', '0px');
	});

	test('Alert warning в dark — нейтральная карточка с иконкой в tone и без полосы', async ({page}) => {
		await visitStory(page, 'altum-components-alert--playground&args=tone:warning', {theme: 'dark'});
		const alert = page.locator('#storybook-root [data-tone="warning"]').first();
		await expect(alert).toBeVisible();
		const iconColor = await alert.evaluate((node) => {
			const icon = node.querySelector('[data-status-icon]');
			return icon ? getComputedStyle(icon).color : null;
		});
		expect(iconColor).toBe('rgb(230, 190, 104)');
		const surface = await alert.evaluate((node) => {
			const probe = document.createElement('div');
			node.parentElement?.append(probe);
			try {
				probe.style.backgroundColor = 'var(--altum-color-surface)';
				return {
					background: getComputedStyle(node).backgroundColor,
					expected: getComputedStyle(probe).backgroundColor,
					borderInlineStart: getComputedStyle(node).borderInlineStartWidth,
				};
			} finally {
				probe.remove();
			}
		});
		expect(surface.background).toBe(surface.expected);
		expect(surface.borderInlineStart).toBe('0px');
	});
});
