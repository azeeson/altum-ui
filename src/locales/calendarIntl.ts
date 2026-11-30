import {localeToBcp47} from '../core/utils/locale';
import type {LocaleCode} from './types';

export type CalendarLabelKind = 'months' | 'monthsShort' | 'weekdaysShort';

const formatters = new Map<string, Intl.DateTimeFormat>();
const labels = new Map<string, string[]>();

function getFormatter(locale: LocaleCode, kind: CalendarLabelKind): Intl.DateTimeFormat {
	const key = `${locale}:${kind}`;
	let formatter = formatters.get(key);
	if (!formatter) {
		formatter = new Intl.DateTimeFormat(localeToBcp47(locale), {
			...(kind === 'weekdaysShort'
				? {weekday: 'short' as const}
				: {month: kind === 'months' ? 'long' as const : 'short' as const}),
			timeZone: 'UTC',
		});
		formatters.set(key, formatter);
	}
	return formatter;
}

function capitalize(value: string, locale: LocaleCode): string {
	return value.charAt(0).toLocaleUpperCase(localeToBcp47(locale)) + value.slice(1);
}

function normalizeLabel(value: string, locale: LocaleCode, kind: CalendarLabelKind): string {
	if (kind === 'months') return capitalize(value, locale);
	const withoutDot = value.endsWith('.') ? value.slice(0, -1) : value;
	return capitalize(withoutDot.slice(0, kind === 'monthsShort' ? 3 : 2), locale);
}

export function getCalendarLabels(locale: LocaleCode, kind: CalendarLabelKind): string[] {
	const key = `${locale}:${kind}`;
	const cached = labels.get(key);
	if (cached) return cached;

	const formatter = getFormatter(locale, kind);
	const result = Array.from({length: kind === 'weekdaysShort' ? 7 : 12}, (_, index) => {
		const date = kind === 'weekdaysShort'
			? new Date(Date.UTC(2024, 0, index + 1))
			: new Date(Date.UTC(2024, index, 1));
		return normalizeLabel(formatter.format(date), locale, kind);
	});
	labels.set(key, result);
	return result;
}
