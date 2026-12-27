import {test, expect} from '@playwright/test';
import {fitCount} from '../../src/core/utils/fitCount';

test.describe('fitCount', () => {
	test('все элементы влезают без хвоста', () => {
		expect(fitCount({
			available: 100,
			widths: [20, 20, 20],
			gap: 4,
		})).toBe(3);
	});

	test('хвост учитывается как gap + ширина «+N»', () => {
		/* 4 по 20 + 3 gap = 92; два элемента: 40 + 4 gap + 4 + 24 = 72 ≤ 80. */
		expect(fitCount({
			available: 80,
			widths: [
				20,
				20,
				20,
				20
			],
			gap: 4,
			tailWidth: 24,
		})).toBe(2);
	});

	test('функция хвоста получает число скрытых', () => {
		const hidden: number[] = [];
		const result = fitCount({
			available: 80,
			widths: [
				20,
				20,
				20,
				20
			],
			gap: 4,
			tailWidth: (count) => {
				hidden.push(count);
				return 18 + count;
			},
		});
		expect(result).toBe(2);
		expect(hidden).toEqual([1, 2]);
	});

	test('minVisible=0 оставляет только хвост, minVisible=1 — один элемент', () => {
		const widths = [100, 100];
		expect(fitCount({
			available: 60,
			widths,
			gap: 4,
			tailWidth: 20
		})).toBe(0);
		expect(fitCount({
			available: 60,
			widths,
			gap: 4,
			tailWidth: 20,
			minVisible: 1
		})).toBe(1);
	});

	test('maxVisible ограничивает окно', () => {
		expect(fitCount({
			available: 1000,
			widths: [
				10,
				10,
				10,
				10
			],
			gap: 0,
			maxVisible: 2,
			tailWidth: 10,
		})).toBe(2);
	});

	test('slack не прячет визуально влезающий элемент', () => {
		expect(fitCount({
			available: 67.5,
			widths: [20, 20, 20],
			gap: 4,
			tailWidth: 24,
		})).toBe(1);
		expect(fitCount({
			available: 67.5,
			widths: [20, 20, 20],
			gap: 4,
			tailWidth: 24,
			slack: 1,
		})).toBe(3);
	});
});
