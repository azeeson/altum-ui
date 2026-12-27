#!/usr/bin/env node
/**
 * Регрессионный аудит токенов, CSS-гигиены и stacking-слоёв.
 *
 * Проверяет:
 * - каждый `var(--altum-*)` определён (в CSS/TSX/TS) или имеет fallback;
 * - `!important` встречается только в autofill и reduced-motion;
 * - нет `color-mix(in srgb, ...)`;
 * - `::before`/`::after` с `inset: 0` имеют `z-index`, а модули с локальным
 *   `z-index` (вне popover/dialog) задают `isolation: isolate`;
 * - `data-focus-modality` на месте, фокусное кольцо не содержит старый цвет,
 *   `--altum-color-status-warning-ctrl` не вернулся, color-токенов ровно 57.
 *
 * Использование: node scripts/check-tokens.mjs
 * Код выхода 1 при нарушениях.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {loadTokenEntries} from './load-tokens.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TOKEN_COUNT_EXPECTED = 57;
const WARNING_CTRL = '--altum-color-status-warning-ctrl';
const FOCUS_LEGACY_COLOR = '#f8fafcb8';

function walk(dir, acc = []) {
	if (!fs.existsSync(dir)) return acc;
	for (const name of fs.readdirSync(dir)) {
		const full = path.join(dir, name);
		if (fs.statSync(full).isDirectory()) walk(full, acc);
		else acc.push(full);
	}
	return acc;
}

function readSourceFiles(root = ROOT) {
	const files = new Map();
	for (const file of walk(path.join(root, 'src'))) {
		if (!/\.(css|tsx?)$/.test(file)) continue;
		files.set(path.relative(root, file).split(path.sep).join('/'), fs.readFileSync(file, 'utf8'));
	}
	return files;
}

function readTokens() {
	return loadTokenEntries();
}

const stripCssComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

function parseDeclaration(raw) {
	const colon = raw.indexOf(':');
	if (colon < 0) return null;
	const prop = raw.slice(0, colon).trim();
	const value = raw.slice(colon + 1).trim();
	if (!prop || !value) return null;
	return {prop, value, raw};
}

/**
 * Простой парсер CSS с поддержкой вложенности и строк.
 * Возвращает правила с цепочкой селекторов/at-rule и непосредственными декларациями.
 */
export function parseCssRules(source) {
	const rules = [];
	const stack = [];
	let buffer = '';
	let parentheses = 0;
	let quote = null;

	const flushDeclaration = () => {
		const raw = buffer.trim();
		buffer = '';
		if (!raw || !stack.length) return;
		const declaration = parseDeclaration(raw);
		if (declaration) stack[stack.length - 1].declarations.push(declaration);
	};

	for (let index = 0; index < source.length; index += 1) {
		const char = source[index];
		if (quote) {
			buffer += char;
			if (char === '\\') {
				buffer += source[index + 1] ?? '';
				index += 1;
			} else if (char === quote) {
				quote = null;
			}
			continue;
		}
		if (char === '"' || char === "'") {
			quote = char;
			buffer += char;
			continue;
		}
		if (char === '(') parentheses += 1;
		if (char === ')') parentheses = Math.max(0, parentheses - 1);
		if (parentheses > 0 || char === ')' || char === '(') {
			buffer += char;
			continue;
		}
		if (char === '{') {
			stack.push({prelude: buffer.trim(), declarations: []});
			buffer = '';
			continue;
		}
		if (char === '}') {
			flushDeclaration();
			const block = stack.pop();
			if (block && block.declarations.length > 0) {
				const chain = [
					...stack.map((item) => item.prelude).filter(Boolean),
					block.prelude,
				].filter(Boolean);
				rules.push({
					selector: chain.join(' '),
					chain,
					declarations: block.declarations,
				});
			}
			continue;
		}
		if (char === ';') {
			flushDeclaration();
			continue;
		}
		buffer += char;
	}
	return rules;
}

const ALTUM_DEFINITION_RE = /(--altum-[A-Za-z0-9_-]+)\s*:/g;
const TS_KEY_DEFINITION_RE = /['"](--altum-[A-Za-z0-9_-]+)['"]\s*(?:as\s+string\s*)?\]?\s*(?::|=)/g;
const TS_SET_PROPERTY_RE = /setProperty\(\s*['"](--altum-[A-Za-z0-9_-]+)['"]/g;
const VAR_OPEN_RE = /var\(/g;

function findVarUsages(source) {
	const usages = [];
	for (const match of source.matchAll(VAR_OPEN_RE)) {
		const start = match.index + match[0].length;
		let depth = 0;
		let comma = false;
		let end = -1;
		for (let index = start; index < source.length; index += 1) {
			const char = source[index];
			if (char === '(') depth += 1;
			else if (char === ')') {
				if (depth === 0) {
					end = index;
					break;
				}
				depth -= 1;
			} else if (char === ',' && depth === 0) {
				comma = true;
			}
		}
		if (end < 0) continue;
		const inner = source.slice(start, end);
		const name = inner.match(/^\s*(--[A-Za-z0-9_-]+)/)?.[1];
		if (name?.startsWith('--altum-')) usages.push({name, hasFallback: comma});
	}
	return usages;
}

function collectDefinitions(files) {
	const definitions = new Set();
	for (const [file, raw] of files) {
		if (file.endsWith('.css')) {
			for (const match of stripCssComments(raw).matchAll(ALTUM_DEFINITION_RE)) {
				definitions.add(match[1]);
			}
		} else {
			for (const match of raw.matchAll(TS_KEY_DEFINITION_RE)) definitions.add(match[1]);
			for (const match of raw.matchAll(TS_SET_PROPERTY_RE)) definitions.add(match[1]);
		}
	}
	return definitions;
}

function checkTokenUsage(files) {
	const violations = [];
	const definitions = collectDefinitions(files);
	for (const [file, raw] of files) {
		const source = file.endsWith('.css') ? stripCssComments(raw) : raw;
		for (const usage of findVarUsages(source)) {
			if (!definitions.has(usage.name) && !usage.hasFallback) {
				violations.push(`${file}: неопределённый токен var(${usage.name}) без fallback`);
			}
		}
	}
	return violations;
}

function checkImportant(files) {
	const violations = [];
	for (const [file, raw] of files) {
		if (!file.endsWith('.css')) continue;
		for (const rule of parseCssRules(stripCssComments(raw))) {
			const context = rule.chain.join(' ');
			const allowed = /-webkit-autofill|prefers-reduced-motion/.test(context);
			for (const declaration of rule.declarations) {
				if (/!important/.test(declaration.raw) && !allowed) {
					violations.push(`${file}: !important вне whitelist (${rule.selector})`);
				}
			}
		}
	}
	return violations;
}

function checkSrgbMix(files) {
	const violations = [];
	for (const [file, raw] of files) {
		const source = file.endsWith('.css') ? stripCssComments(raw) : raw;
		if (/color-mix\(\s*in\s+srgb\b/i.test(source)) {
			violations.push(`${file}: color-mix(in srgb, ...) — используйте in oklch/oklab`);
		}
	}
	return violations;
}

function isZeroInset(value) {
	const parts = value.trim().split(/\s+/);
	return parts.length > 0 && parts.length <= 4
		&& parts.every((part) => /^0(?:px)?$/i.test(part));
}

function isPortalSelector(selector) {
	return /(?:^|[^a-z-])(?:popover|dialog)(?:[^a-z-]|$)|:popover-open|::backdrop/i.test(selector);
}

function checkStacking(files) {
	const violations = [];
	for (const [file, raw] of files) {
		if (!file.endsWith('.css')) continue;
		const css = stripCssComments(raw);
		const hasIsolation = /isolation\s*:\s*isolate\b/.test(css);
		for (const rule of parseCssRules(css)) {
			const isPseudo = /::(?:before|after)\b/.test(rule.selector);
			const inset = rule.declarations.find((item) => (
				item.prop === 'inset' && isZeroInset(item.value)
			));
			if (isPseudo && inset) {
				if (!rule.declarations.some((item) => item.prop === 'z-index')) {
					violations.push(`${file}: ::before/::after с inset: 0 без z-index (${rule.selector})`);
				}
				if (!hasIsolation) {
					violations.push(`${file}: ::before/::after с inset: 0, но нет isolation: isolate`);
				}
			}
			const zIndex = rule.declarations.some((item) => item.prop === 'z-index');
			if (zIndex && !hasIsolation && !isPortalSelector(rule.selector)) {
				violations.push(`${file}: локальный z-index без isolation: isolate (${rule.selector})`);
			}
		}
	}
	return violations;
}

function checkThemeBaseline(files, tokens) {
	const violations = [];
	const semantic = tokens.filter((token) => (
		token.name.startsWith('--altum-color-')
		|| token.name === '--altum-overlay-scrim'
		|| token.name === '--altum-focus-ring-color'
	));
	if (semantic.length !== TOKEN_COUNT_EXPECTED) {
		violations.push(`src/tokens/tokens.ts: семантических color-токенов ${semantic.length}, ожидается ${TOKEN_COUNT_EXPECTED}`);
	}
	const focusRing = tokens.find((token) => token.name === '--altum-focus-ring-color');
	if (!focusRing || focusRing.value.includes(FOCUS_LEGACY_COLOR)) {
		violations.push('src/tokens/tokens.ts: --altum-focus-ring-color содержит устаревший #f8fafcb8');
	}
	if (tokens.some((token) => token.name === WARNING_CTRL)) {
		violations.push(`src/tokens/tokens.ts: вернулся удалённый ${WARNING_CTRL}`);
	}
	const themeFile = 'src/components/ThemeProvider/ThemeProvider.tsx';
	const themeSource = files.get(themeFile) ?? '';
	if (!/dataset\.focusModality|data-focus-modality/.test(themeSource)) {
		violations.push(`${themeFile}: отсутствует data-focus-modality`);
	}
	for (const [file, raw] of files) {
		if (raw.includes(WARNING_CTRL)) violations.push(`${file}: использовать ${WARNING_CTRL} запрещено`);
		if (raw.includes(FOCUS_LEGACY_COLOR)) violations.push(`${file}: устаревший цвет ${FOCUS_LEGACY_COLOR}`);
	}
	return violations;
}

export function analyze(files, tokens) {
	return [
		...checkTokenUsage(files),
		...checkImportant(files),
		...checkSrgbMix(files),
		...checkStacking(files),
		...checkThemeBaseline(files, tokens),
	];
}

export function checkRepository(root = ROOT) {
	return analyze(readSourceFiles(root), readTokens());
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
	const violations = checkRepository();
	if (violations.length > 0) {
		console.error(`check-tokens: ${violations.length} нарушений:\n`);
		for (const violation of violations) console.error(`  • ${violation}`);
		process.exit(1);
	}
	console.log('check-tokens: токены, CSS-гигиена и stacking-слои в порядке.');
}

export {ROOT};
