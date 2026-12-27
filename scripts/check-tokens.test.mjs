import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyze, checkRepository} from './check-tokens.mjs';

const focusRing = {name: '--altum-focus-ring-color', value: 'var(--altum-color-focus-border)'};

function baseFiles() {
	return new Map([
		['src/components/ThemeProvider/ThemeProvider.tsx', 'document.documentElement.dataset.focusModality = mode;'],
		['src/sample.module.css', '--altum-color-bg: light-dark(#fff, #000);\n.sample { color: var(--altum-color-bg); }'],
	]);
}

function baseTokens() {
	return [
		focusRing,
		{name: '--altum-color-bg', value: 'light-dark(#fff, #000)'},
	];
}

test('текущий репозиторий проходит аудит', () => {
	assert.deepEqual(checkRepository(), []);
});

test('ловит неопределённый altum-токен без fallback', () => {
	const files = baseFiles();
	files.set('src/broken.module.css', '.x { color: var(--altum-missing); }');
	const violations = analyze(files, baseTokens());
	assert.ok(violations.some((line) => line.includes('--altum-missing')));
});

test('разрешает неопределённый токен с fallback', () => {
	const files = baseFiles();
	files.set('src/ok.module.css', '.x { color: var(--altum-missing, var(--altum-color-bg)); }');
	const violations = analyze(files, baseTokens());
	assert.equal(violations.filter((line) => line.includes('--altum-missing')).length, 0);
});

test('ловит !important вне whitelist', () => {
	const files = baseFiles();
	files.set('src/important.module.css', '.x { color: red !important; }');
	const violations = analyze(files, baseTokens());
	assert.ok(violations.some((line) => line.includes('!important')));
});

test('разрешает !important в autofill и reduced-motion', () => {
	const files = baseFiles();
	files.set('src/allowed.module.css', `
		.x { &:-webkit-autofill { color: red !important; } }
		@media (prefers-reduced-motion: reduce) { .x { scroll-behavior: auto !important; } }
	`);
	const violations = analyze(files, baseTokens());
	assert.equal(violations.filter((line) => line.includes('!important')).length, 0);
});

test('ловит color-mix(in srgb, ...)', () => {
	const files = baseFiles();
	files.set('src/srgb.module.css', '.x { color: color-mix(in srgb, red 10%, transparent); }');
	const violations = analyze(files, baseTokens());
	assert.ok(violations.some((line) => line.includes('in srgb')));
});

test('ловит stacking-регрессии', () => {
	const files = baseFiles();
	files.set('src/stack.module.css', `
		.item { &::after { position: absolute; inset: 0; } }
		.row { position: relative; z-index: 1; }
	`);
	const violations = analyze(files, baseTokens());
	assert.ok(violations.some((line) => line.includes('::before/::after с inset: 0')));
	assert.ok(violations.some((line) => line.includes('локальный z-index')));
});

test('разрешает stacking при isolation и z-index', () => {
	const files = baseFiles();
	files.set('src/stack-ok.module.css', `
		.item { isolation: isolate; &::after { position: absolute; inset: 0; z-index: 0; } }
		.row { position: relative; isolation: isolate; z-index: 1; }
	`);
	const violations = analyze(files, baseTokens());
	assert.equal(violations.filter((line) => line.includes('stacking') || line.includes('z-index') || line.includes('inset: 0')).length, 0);
});

test('ловит отклонение semantic color-токенов, старый цвет и warning-ctrl', () => {
	const files = baseFiles();
	const tokens = [
		{...focusRing, value: 'var(--altum-color-focus-border) #f8fafcb8'},
		{name: '--altum-color-bg', value: 'light-dark(#fff, #000)'},
		{name: '--altum-color-status-warning-ctrl', value: '#ff0'},
	];
	files.set('src/legacy.module.css', '.x { color: var(--altum-color-status-warning-ctrl, #ff0); }');
	const violations = analyze(files, tokens);
	assert.ok(violations.some((line) => line.includes('семантических color-токенов')));
	assert.ok(violations.some((line) => line.includes('--altum-color-status-warning-ctrl')));
	assert.ok(violations.some((line) => line.includes('#f8fafcb8')));
});
