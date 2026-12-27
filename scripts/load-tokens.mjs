/**
 * Загрузка `src/tokens/tokens.ts` в Node без TypeScript-рантайма.
 * Файл — чистые данные без импортов; esbuild снимает типы, `new Function`
 * возвращает четыре объекта. Так скрипты и аудит работают на Node >= 18.
 */
import {readFileSync} from 'node:fs';
import {transformSync} from 'esbuild';

const TOKENS_SOURCE = new URL('../src/tokens/tokens.ts', import.meta.url);

export function loadTokenData() {
	const source = readFileSync(TOKENS_SOURCE, 'utf8');
	const code = transformSync(source, {
		loader: 'ts',
		format: 'esm',
		target: 'es2020',
	}).code.replace(/^export\s+/gm, '');
	return new Function(`${code}; return {scale, semantic, light, dark};`)();
}

/** Плоский список токенов в порядке `scale`, `semantic`, `light`, с dark-переопределениями. */
export function loadTokenEntries() {
	const {scale, semantic, light, dark} = loadTokenData();
	const entries = [];
	for (const [name, value] of [...Object.entries(scale), ...Object.entries(semantic), ...Object.entries(light)]) {
		entries.push({
			name,
			value,
			...(Object.hasOwn(dark, name) ? {darkValue: dark[name]} : {}),
		});
	}
	return entries;
}

export function loadTokenNames() {
	const {scale, semantic, light} = loadTokenData();
	return [...Object.keys(scale), ...Object.keys(semantic), ...Object.keys(light)];
}
