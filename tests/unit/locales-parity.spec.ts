import {test, expect} from '@playwright/test';
import * as localesEntry from '../../src/entries/locales';
import {en} from '../../src/locales/en';
import {ru} from '../../src/locales/ru';

function keyPaths(value: unknown, prefix = ''): string[] {
	if (Array.isArray(value) || value === null || typeof value !== 'object') {
		return [prefix];
	}
	return Object.entries(value).flatMap(([key, nested]) => keyPaths(
		nested,
		prefix ? `${prefix}.${key}` : key,
	));
}

test.describe('Локали', () => {
	test('ru и en имеют одинаковый набор ключей', () => {
		expect(keyPaths(en).sort()).toEqual(keyPaths(ru).sort());
	});

	test('altum/locales — чистый вход без client-хуков', () => {
		expect(localesEntry.ru).toBe(ru);
		expect(localesEntry.en).toBe(en);
		expect(typeof localesEntry.translate).toBe('function');
		expect(typeof localesEntry.deepMergeMessages).toBe('function');
		expect('useLocale' in localesEntry).toBe(false);
		expect('useT' in localesEntry).toBe(false);
	});
});
