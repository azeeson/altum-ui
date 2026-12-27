/**
 * Единый источник токенов темы — `src/tokens/tokens.ts`.
 *
 * Генерирует:
 *   src/styles/tokens.css      — `@layer altum.tokens`, светлая тема, dark-overrides и color-scheme;
 *   src/tokens/tokenNames.ts   — строгий union `AltumTokenName`.
 *
 *   node scripts/build-tokens.mjs            # tokens.ts -> сгенерированные файлы
 *   node scripts/build-tokens.mjs --check    # проверка diff без записи (входит в npm test)
 */
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {URL} from 'node:url';
import {loadTokenData, loadTokenNames} from './load-tokens.mjs';

const CSS_URL = new URL('../src/styles/tokens.css', import.meta.url);
const NAMES_URL = new URL('../src/tokens/tokenNames.ts', import.meta.url);
const VAR_RE = /var\((--[A-Za-z0-9_-]+)/g;
const COLOR_NAMES = new Set(['--altum-overlay-scrim', '--altum-focus-ring-color']);
const isColorToken = (name) => name.startsWith('--altum-color-') || COLOR_NAMES.has(name);

function validate(data) {
	const names = new Set();
	const problems = [];
	for (const group of ['scale', 'semantic', 'light']) {
		for (const [name, value] of Object.entries(data[group])) {
			if (names.has(name)) problems.push(`дубль токена: ${name}`);
			names.add(name);
			if (!value?.trim()) problems.push(`пустое значение: ${name}`);
		}
	}
	for (const [name, value] of Object.entries(data.dark)) {
		if (!names.has(name)) problems.push(`dark-переопределение без базового токена: ${name}`);
		if (!value?.trim()) problems.push(`пустое dark-значение: ${name}`);
	}
	for (const group of ['scale', 'semantic', 'light']) {
		for (const [name, value] of Object.entries(data[group])) {
			for (const match of value.matchAll(VAR_RE)) {
				if (!names.has(match[1])) problems.push(`${name}: ссылка на неизвестный токен ${match[1]}`);
			}
		}
	}
	for (const [name, value] of Object.entries(data.dark)) {
		for (const match of value.matchAll(VAR_RE)) {
			if (!names.has(match[1])) problems.push(`${name} (dark): ссылка на неизвестный токен ${match[1]}`);
		}
	}
	if (problems.length > 0) throw new Error(`src/tokens/tokens.ts:\n  ${problems.join('\n  ')}`);
}

function indent(lines, spaces) {
	const pad = ' '.repeat(spaces);
	return lines.map((line) => (line ? `${pad}${line}` : line));
}

function declaration(name, value) {
	return `${name}: ${value};`;
}

function quote(value) {
	return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

function emitCss(data) {
	const {scale, semantic, light, dark} = data;
	const base = [];
	for (const [name, value] of [...Object.entries(scale), ...Object.entries(semantic), ...Object.entries(light)]) {
		const darkValue = dark[name];
		base.push(declaration(
			name,
			darkValue !== undefined && isColorToken(name)
				? `light-dark(${value}, ${darkValue})`
				: value,
		));
	}
	base.push('color-scheme: light dark;');
	const overrides = Object.entries(dark)
		.filter(([name]) => !isColorToken(name))
		.map(([name, value]) => declaration(name, value));
	const lines = [
		'/* Сгенерировано scripts/build-tokens.mjs из src/tokens/tokens.ts. Не редактировать вручную. */',
		'@layer altum.tokens {',
		'  [data-theme] {',
		...indent(base, 4),
		'  }',
		'',
		"  [data-theme='light'] {",
		'    color-scheme: light;',
		'  }',
		'',
		"  [data-theme='dark'] {",
		'    color-scheme: dark;',
		'  }',
	];
	if (overrides.length > 0) {
		lines.push(
			'',
			"  [data-theme='dark'] {",
			...indent(overrides, 4),
			'  }',
			'',
			'  @media (prefers-color-scheme: dark) {',
			"    [data-theme]:not([data-theme='light']) {",
			...indent(overrides, 6),
			'    }',
			'  }',
		);
	}
	lines.push('}', '');
	return lines.join('\n');
}

function emitNames(names) {
	return [
		'/* Сгенерировано scripts/build-tokens.mjs из src/tokens/tokens.ts. Не редактировать вручную. */',
		'',
		'/** Имя CSS custom property токена Altum. */',
		'export type AltumTokenName =',
		...names.map((name, index) => `\t| '${name}'${index === names.length - 1 ? ';' : ''}`),
		'',
	].join('\n');
}

const mode = process.argv.includes('--check') ? 'check' : 'generate';
const data = loadTokenData();
validate(data);
const expectedCss = emitCss(data);
const expectedNames = emitNames(loadTokenNames());
const actualCss = existsSync(CSS_URL) ? readFileSync(CSS_URL, 'utf8') : '';
const actualNames = existsSync(NAMES_URL) ? readFileSync(NAMES_URL, 'utf8') : '';

if (mode === 'check') {
	const problems = [];
	if (actualCss !== expectedCss) problems.push('src/styles/tokens.css');
	if (actualNames !== expectedNames) problems.push('src/tokens/tokenNames.ts');
	if (problems.length > 0) {
		throw new Error(`Сгенерированные токены разошлись с tokens.ts: ${problems.join(', ')}. Запустите npm run build:tokens.`);
	}
	console.log(`tokens: ${loadTokenNames().length}, сгенерированные файлы совпадают`);
} else {
	writeFileSync(CSS_URL, expectedCss);
	writeFileSync(NAMES_URL, expectedNames);
	console.log(`tokens: ${loadTokenNames().length}, tokens.css и tokenNames.ts обновлены`);
}
