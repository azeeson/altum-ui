import type {RelativeTimeProps} from './RelativeTime.types';
export type {RelativeTimeProps} from './RelativeTime.types';

import {useLocale} from '../../locales/localeContext';
import {localeToBcp47} from '../../core/utils/locale';
import {useNow} from '../../hooks/useNow';
import {Tooltip, type TooltipTriggerProps} from '../Tooltip/Tooltip';
import {Text} from '../Text/Text';
import {uRef} from '../../core/utils/bundle';

const UNITS = [
	[60, 1, 'second'],
	[3600, 60, 'minute'],
	[86400, 3600, 'hour'],
	[86400 * 30, 86400, 'day'],
	[86400 * 365, 86400 * 30, 'month'],
] as const;

const relativeTimeFormatters = new Map<string, Intl.RelativeTimeFormat>();

function getRelativeTimeFormatter(locale: string): Intl.RelativeTimeFormat {
	let formatter = relativeTimeFormatters.get(locale);
	if (!formatter) {
		formatter = new Intl.RelativeTimeFormat(locale, {numeric: 'auto'});
		relativeTimeFormatters.set(locale, formatter);
	}
	return formatter;
}

function toDate(input: Date | string | number): Date | null {
	const date = input instanceof Date ? input : new Date(input);
	return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * Форматирует относительное время («2 ч назад», «только что»).
 * @param date - Дата.
 * @param locale - Локаль.
 * @param now - Текущий момент.
 */
export function formatRelativeTime(
	date: Date,
	locale = 'ru-RU',
	now: Date = new Date(),
): string {
	const diffSec = Math.round((date.getTime() - now.getTime()) / 1000);
	const abs = Math.abs(diffSec);
	const rtf = getRelativeTimeFormatter(locale);
	for (const [limit, div, unit] of UNITS) {
		if (abs < limit) return rtf.format(Math.round(diffSec / div), unit);
	}
	return rtf.format(Math.round(diffSec / (86400 * 365)), 'year');
}

/**
 * Относительное время для лент и таблиц («2 ч назад»).
 * Точная дата показывается в `Tooltip` (300ms), текст — muted 12px `tabular-nums`.
 *
 * @component
 * @example
 * <RelativeTime date={row.updatedAt} />
 */
export const RelativeTime = ({
	date,
	locale,
	updateInterval = 30_000,
	showAbsoluteTitle = true,
	className,
	title,
	rootRef,
	color: _color,
	...rest
}: RelativeTimeProps) => {
	const {locale: localeCode} = useLocale();
	const resolvedLocale = locale ?? localeToBcp47(localeCode);
	const resolved = toDate(date);
	const now = useNow(resolved ? updateInterval : 0);
	const label = resolved ? formatRelativeTime(resolved, resolvedLocale, now) : '—';
	const absolute = title ?? (resolved && showAbsoluteTitle
		? resolved.toLocaleString(resolvedLocale)
		: undefined);
	const renderTime = (
		slotProps?: TooltipTriggerProps,
		slotRef?: (node: HTMLTimeElement | null) => void,
	) => (
		<Text
			as='time'
			size='xs'
			color='tertiary'
			tabular
			rootRef={slotRef ? uRef(rootRef, slotRef) : rootRef}
			{...rest}
			{...slotProps}
			className={className}
			dateTime={resolved?.toISOString()}
		>
			{label}
		</Text>
	);

	if (!absolute) return renderTime();

	return (
		<Tooltip content={absolute} openDelay={300}>
			{(slotProps, slotRef) => renderTime(slotProps, slotRef)}
		</Tooltip>
	);
};
