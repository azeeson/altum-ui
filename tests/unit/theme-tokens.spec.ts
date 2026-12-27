import {test, expect} from '@playwright/test';
import {readFileSync, readdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {contrastRatio, parseColor, relativeLuminance, sourceOver} from '../helpers/contrast';
import {loadTokenData, loadTokenEntries} from '../../scripts/load-tokens.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tokenData = loadTokenData();
const tokens = loadTokenEntries();
const css = readFileSync(
	path.join(root, 'src/styles/tokens.css'),
	'utf8',
);

const byName = new Map(tokens.map((token) => [token.name, token]));
const DECL = /^\s+(--[A-Za-z0-9_-]+):\s*(.+);\s*$/;
const REF = /var\((--[A-Za-z0-9_-]+)/g;

function parseBlock(selector: string) {
	const lines = css.split('\n');
	const start = lines.findIndex((line) => line.trim().startsWith(`${selector} {`));
	if (start < 0) return [];
	const indent = lines[start].match(/^\s*/)?.[0].length ?? 0;
	const end = lines.findIndex((line, index) => (
		index > start
		&& (line.match(/^\s*/)?.[0].length ?? 0) === indent
		&& line.trim() === '}'
	));
	return lines.slice(start + 1, end).filter((line) => line.trim());
}

const rootCss = new Map(
	parseBlock('[data-theme]')
		.map((line) => line.match(DECL))
		.filter((match): match is RegExpMatchArray => match !== null)
		.map((match) => [match[1], match[2].trim()]),
);

const isColorToken = (name: string) => (
	name.startsWith('--altum-color-')
	|| name === '--altum-overlay-scrim'
	|| name === '--altum-focus-ring-color'
);

function expectedCssValue(token: {
	name: string;
	value: string;
	darkValue?: string
}) {
	return token.darkValue !== undefined && isColorToken(token.name)
		? `light-dark(${token.value}, ${token.darkValue})`
		: token.value;
}

test.describe('Токены темы', () => {
	test('имена уникальны, значения заданы', () => {
		const names = tokens.map((token) => token.name);
		expect(new Set(names).size).toBe(names.length);
		for (const token of tokens) expect(token.value, token.name).toBeTruthy();
	});

	test('все ссылки var() ведут на известные токены', () => {
		for (const token of tokens) {
			for (const value of [token.value, token.darkValue]) {
				for (const match of value?.matchAll(REF) ?? []) {
					expect(byName.has(match[1]), `${token.name} → ${match[1]}`).toBe(true);
				}
			}
		}
	});

	test('цветовое ядро содержит 57 семантических токенов без component state matrix', () => {
		const colors = tokens.filter((token) => (
			token.name.startsWith('--altum-color-')
			|| token.name === '--altum-overlay-scrim'
			|| token.name === '--altum-focus-ring-color'
			|| token.name === '--altum-scrim'
		));
		const surfaceStateTokens = new Set([
			'--altum-color-surface-active',
			'--altum-color-surface-hover',
			'--altum-color-input-border-hover',
			'--altum-color-scrollbar-hover',
			'--altum-color-segment-active',
			'--altum-color-brand-hover',
			'--altum-color-brand-active',
			'--altum-color-brand-selected',
			'--altum-color-danger-hover',
			'--altum-color-danger-active',
		]);
		expect(colors).toHaveLength(57);
		expect(colors.every((token) => (
			surfaceStateTokens.has(token.name)
			|| !/-(?:hover|pressed|active|selected)/.test(token.name)
		))).toBe(true);
	});

	test('dark задаёт тень dropdown, tint-прозрачности и цветовые пары', () => {
		expect(tokenData.dark['--altum-shadow-dropdown']).toBe('0 12px 32px rgba(0, 0, 0, 0.45)');
		expect(tokenData.dark['--altum-tint-soft']).toBe('11%');
		expect(tokenData.dark['--altum-tint-rest']).toBe('15%');
		expect(tokenData.dark['--altum-tint-hover']).toBe('22%');
		expect(tokenData.dark['--altum-tint-active']).toBe('28%');
		expect(tokenData.dark['--altum-tint-status']).toBe('9%');
		expect(tokenData.dark['--altum-tint-affix-hover']).toBe('11%');
		expect(tokenData.dark['--altum-tint-affix-active']).toBe('16%');
		expect(tokenData.light['--altum-color-brand']).toBe('#475569');
		expect(tokenData.dark['--altum-color-brand']).toBe('#4f6380');
	});

	test('ключевые токены аудита зафиксированы', () => {
		expect(byName.get('--altum-color-brand')?.value).toBe('#475569');
		expect(byName.get('--altum-color-brand-fg')?.value).toBe('#3c4758');
		expect(byName.get('--altum-color-focus-border')?.value).toBe('#556377');
		expect(byName.get('--altum-color-segment-active')?.value).toBe('#ffffff');
		expect(byName.get('--altum-color-disabled-bg')?.value).toBe('#f0f3f6');
		expect(byName.get('--altum-color-status-warning')?.value).toBe('#945406');
		expect(byName.get('--altum-color-glass-bg')?.value).toBe('rgb(255 255 255 / 0.78)');
		expect(byName.get('--altum-control-height-md')?.value).toBe('36px');
		expect(byName.get('--altum-dialog-max-width-sm')?.value).toBe('440px');
		expect(byName.get('--altum-dialog-max-width-md')?.value).toBe('520px');
		expect(byName.get('--altum-dialog-max-width-lg')?.value).toBe('720px');
		expect(byName.get('--altum-overlay-close-size')?.value).toBe('32px');
		expect(byName.get('--altum-field-min-height-md')?.value).toBe('var(--altum-field-float-height-md)');
		expect(byName.get('--altum-field-float-height-md')?.value).toBe('42px');
		expect(byName.get('--altum-field-pad-top-md')?.value).toBe('17px');
		expect(byName.get('--altum-control-icon-size-md')?.value).toBe('14px');
		expect(byName.get('--altum-control-gap-md')?.value).toBe('6px');
		expect(byName.get('--altum-shadow-dropdown')?.value).toBe('0 4px 12px rgba(15, 23, 42, 0.08), 0 1px 2px rgba(15, 23, 42, 0.04)');
		expect(byName.get('--altum-shadow-surface')?.value).toBe('0 1px 2px rgb(15 23 42 / 0.04)');
		expect(byName.get('--altum-ring-segment-active')?.value).toBe('inset 0 0 0 1px rgba(15, 23, 42, 0.06)');
		expect(byName.get('--altum-color-surface-field-elevated')?.value).toBe('#ffffff');
		expect(byName.get('--altum-field-surface-elevated')?.value).toBe('var(--altum-color-surface-field-elevated)');
		expect(byName.get('--altum-toggle-box-size')?.value).toBe('18px');
		expect(byName.get('--altum-switch-track-height-md')?.value).toBe('22px');
		expect(byName.get('--altum-chip-height-md')?.value).toBe('26px');
		expect(byName.get('--altum-radius-chip')?.value).toBe('6px');
		expect(byName.get('--altum-color-chart-neutral')?.value).toBe('#64748b');
		expect(byName.has('--altum-scrim')).toBe(false);
	});

	test('фокус и актуальный baseline Плана 1.75 зафиксированы', () => {
		expect(byName.get('--altum-focus-ring-color')?.value).toBe('var(--altum-color-focus-border)');
		expect(byName.get('--altum-focus-gap-color')?.value).toBe('var(--altum-color-bg)');
		expect(rootCss.get('--altum-focus-ring-color')).toBe('var(--altum-color-focus-border)');
		expect(rootCss.get('--altum-focus-gap-color')).toBe('var(--altum-color-bg)');
		expect(byName.get('--altum-g-font-size-4xl')?.value).toBe('32px');
		expect(byName.get('--altum-g-radius-xl')?.value).toBe('16px');
		expect(byName.get('--altum-radius-large')?.value).toBe('var(--altum-g-radius-xl)');
		expect(byName.has('--altum-color-status-warning-ctrl')).toBe(false);
		expect(rootCss.has('--altum-color-status-warning-ctrl')).toBe(false);
		expect(css).not.toContain('#f8fafcb8');
	});

	test('явные темы задают только color-scheme', () => {
		expect(parseBlock("[data-theme='light']").map((line) => line.trim())).toEqual(['color-scheme: light;']);
		expect(parseBlock("[data-theme='dark']").map((line) => line.trim())).toEqual(['color-scheme: dark;']);
	});

	test('tokens.css совпадает с tokens.ts', () => {
		expect(rootCss.size).toBe(tokens.length);
		for (const token of tokens) {
			expect(rootCss.get(token.name), token.name).toBe(expectedCssValue(token));
		}
	});
});


type Scheme = 'light' | 'dark';

function splitTopLevel(value: string): string[] {
	const parts: string[] = [];
	let depth = 0;
	let current = '';
	for (const char of value) {
		if (char === '(') depth += 1;
		if (char === ')') depth -= 1;
		if (char === ',' && depth === 0) {
			parts.push(current.trim());
			current = '';
			continue;
		}
		current += char;
	}
	if (current.trim()) parts.push(current.trim());
	return parts;
}

function resolveToken(name: string, scheme: Scheme): string {
	const token = byName.get(name);
	if (!token) throw new Error(`Unknown token ${name}`);
	const value = token.darkValue && scheme === 'dark' ? token.darkValue : token.value;
	const ref = value.match(/^var\((--[A-Za-z0-9_-]+)\)$/);
	if (ref) return resolveToken(ref[1], scheme);
	if (value.startsWith('light-dark(') && value.endsWith(')')) {
		const [light, dark] = splitTopLevel(value.slice('light-dark('.length, -1));
		return scheme === 'dark' ? dark : light;
	}
	return value;
}

function hexToRgb(hex: string): string {
	const value = hex.replace('#', '');
	const full = value.length === 3
		? value.split('').map((part) => `${part}${part}`).join('')
		: value;
	const [red, green, blue] = [0, 2, 4].map((index) => Number.parseInt(full.slice(index, index + 2), 16));
	return `rgb(${red} ${green} ${blue})`;
}

function colorOf(tokenName: string, scheme: Scheme) {
	const value = resolveToken(tokenName, scheme);
	return parseColor(value.startsWith('#') ? hexToRgb(value) : value);
}

function opaque(tokenName: string, scheme: Scheme) {
	const background = colorOf('--altum-color-surface', scheme);
	return sourceOver(colorOf(tokenName, scheme), background);
}

function ratio(foreground: string, background: string, scheme: Scheme) {
	const bg = sourceOver(colorOf(background, scheme), colorOf('--altum-color-surface', scheme));
	return contrastRatio(colorOf(foreground, scheme), bg);
}

test.describe('Токены: контраст и инженерные инварианты', () => {
	const textPairs: Array<[string, string]> = [];
	for (const background of [
		'--altum-color-bg',
		'--altum-color-surface',
		'--altum-color-surface-elevated',
		'--altum-color-surface-subtle',
		'--altum-color-surface-hover',
	]) {
		textPairs.push(['--altum-color-text', background]);
	}
	for (const foreground of [
		'--altum-color-text-secondary',
		'--altum-color-muted',
		'--altum-color-brand-fg',
		'--altum-color-status-success-fg',
		'--altum-color-status-info-fg',
		'--altum-color-status-warning-fg',
		'--altum-color-status-error-fg',
	]) {
		textPairs.push([foreground, '--altum-color-surface']);
		textPairs.push([foreground, '--altum-color-surface-elevated']);
	}
	textPairs.push(['--altum-color-input-placeholder', '--altum-color-surface']);

	test('WCAG AA: текстовые пары ≥ 4.5:1 в обеих темах', () => {
		for (const scheme of ['light', 'dark'] as const) {
			for (const [foreground, background] of textPairs) {
				expect(ratio(foreground, background, scheme), `${scheme}: ${foreground} на ${background}`)
					.toBeGreaterThanOrEqual(4.5);
			}
		}
	});

	test('WCAG 1.4.11: focus-border и статусные иконки ≥ 3:1', () => {
		for (const scheme of ['light', 'dark'] as const) {
			expect(ratio('--altum-color-focus-border', '--altum-color-surface', scheme), scheme)
				.toBeGreaterThanOrEqual(3);
			for (const token of [
				'--altum-color-status-success',
				'--altum-color-status-info',
				'--altum-color-status-warning',
				'--altum-color-status-error',
			]) {
				expect(ratio(token, '--altum-color-surface', scheme), `${scheme}: ${token}`)
					.toBeGreaterThanOrEqual(3);
			}
		}
	});

	test('input-border-hover заметно отличается от покоя', () => {
		for (const scheme of ['light', 'dark'] as const) {
			const idle = contrastRatio(colorOf('--altum-color-input-border', scheme), opaque('--altum-color-surface', scheme));
			const hover = contrastRatio(colorOf('--altum-color-input-border-hover', scheme), opaque('--altum-color-surface', scheme));
			expect(hover).toBeGreaterThan(idle);
		}
	});

	test('light brand зафиксирован, dark-сегменты имеют верную полярность', () => {
		expect(resolveToken('--altum-color-brand', 'light')).toBe('#475569');
		const surface = opaque('--altum-color-surface', 'dark');
		const track = sourceOver(colorOf('--altum-color-segment-track', 'dark'), surface);
		const active = colorOf('--altum-color-segment-active', 'dark');
		expect(relativeLuminance(track)).toBeLessThan(relativeLuminance(surface));
		expect(relativeLuminance(active)).toBeGreaterThan(relativeLuminance(track));
	});

	test('OKLCH-значения токенов лежат внутри sRGB gamut', () => {
		const oklchToRgb = (l: number, c: number, h: number) => {
			const rad = (h * Math.PI) / 180;
			const a = c * Math.cos(rad);
			const b = c * Math.sin(rad);
			const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
			const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
			const s_ = l - 0.0894841775 * a - 1.2914855480 * b;
			const l3 = l_ ** 3;
			const m3 = m_ ** 3;
			const s3 = s_ ** 3;
			const red = 4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
			const green = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
			const blue = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3;
			return [red, green, blue];
		};
		const values = tokens.flatMap((token) => [token.value, token.darkValue ?? '']);
		for (const value of values) {
			for (const match of value.matchAll(/oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+)/g)) {
				const l = Number(match[1]) / 100;
				const c = Number(match[2]);
				const h = Number(match[3]);
				const rgb = oklchToRgb(l, c, h);
				for (const channel of rgb) {
					expect(channel, `${value} вне sRGB gamut`).toBeGreaterThanOrEqual(-0.0001);
					expect(channel, `${value} вне sRGB gamut`).toBeLessThanOrEqual(1.0001);
				}
			}
		}
	});

	test('шкала z-index и размеры иконок объявлены', () => {
		expect(byName.get('--altum-z-popover')?.value).toBe('120');
		expect(byName.get('--altum-z-toast')?.value).toBe('140');
		expect(byName.get('--altum-z-skip')?.value).toBe('200');
		expect(byName.get('--altum-icon-lg')?.value).toBe('20px');
	});

	test('light-dark() не используется как процент в color-mix', () => {
		const files: string[] = [];
		const walk = (dir: string) => {
			for (const entry of readdirSync(dir, {withFileTypes: true})) {
				const file = path.join(dir, entry.name);
				if (entry.isDirectory()) walk(file);
				else if (file.endsWith('.css')) files.push(file);
			}
		};
		walk(path.join(root, 'src'));
		const invalid = /light-dark\(\s*[\d.]+%\s*,\s*[\d.]+%\s*\)/;
		for (const file of files) {
			expect(readFileSync(file, 'utf8'), path.relative(root, file)).not.toMatch(invalid);
		}
	});

	test('тени и ring активного сегмента валидны как CSS-значения', async ({page}) => {
		await page.setContent(
			`<style>${css}</style><div class="themeProvider" data-theme="light"><i id="probe"></i></div>`,
		);
		const values = await page.locator('#probe').evaluate((node) => {
			const result: Record<string, string> = {};
			for (const name of ['--altum-shadow-surface', '--altum-shadow-dropdown', '--altum-ring-segment-active']) {
				(node as HTMLElement).style.boxShadow = 'none';
				(node as HTMLElement).style.boxShadow = `var(${name})`;
				result[name] = getComputedStyle(node).boxShadow;
			}
			return result;
		});
		expect(values['--altum-shadow-surface']).not.toBe('none');
		expect(values['--altum-shadow-dropdown']).not.toBe('none');
		expect(values['--altum-ring-segment-active']).not.toBe('none');
	});
});
