import type {TextProps} from '../Text';
import type {TitleProps} from '../Title';

/**
 * Пресеты ролей текста.
 * `page`, `modal`, `section`, `card` передаются в `Title`; остальные — в `Text`.
 * Кегль, уровень и вес заголовка задаёт пресет, прочие пропсы остаются снаружи.
 *
 * @example
 * <Title {...TYPE.page}>Настройки</Title>
 * <Text {...TYPE.lead}>Профиль, доступ и уведомления.</Text>
 */
export const TYPE = {
	page: {
		level: 1,
		size: 'lg',
		weight: 'semibold',
	} as const satisfies TitleProps,
	modal: {
		level: 2,
		size: 'md',
		weight: 'semibold',
	} as const satisfies TitleProps,
	section: {
		level: 2,
		size: 'sm',
		weight: 'semibold',
	} as const satisfies TitleProps,
	card: {
		level: 3,
		size: 'xs',
		weight: 'semibold',
	} as const satisfies TitleProps,
	control: {
		size: 'sm',
		weight: 'medium',
	} as const satisfies TextProps,
	eyebrow: {
		size: '2xs',
		weight: 'medium',
		color: 'muted',
		caps: true,
	} as const satisfies TextProps,
	kpi: {
		as: 'span',
		size: 'kpi',
		weight: 'semibold',
	} as const satisfies TextProps,
	lead: {
		as: 'p',
		size: 'lg',
		color: 'secondary',
	} as const satisfies TextProps,
	body: {
		as: 'p',
	} as const satisfies TextProps,
	subtitle: {
		as: 'p',
		size: 'sm',
		color: 'secondary',
	} as const satisfies TextProps,
	label: {
		size: 'sm',
		weight: 'medium',
	} as const satisfies TextProps,
	caption: {
		as: 'p',
		size: 'xs',
		color: 'muted',
	} as const satisfies TextProps,
};

/** Имя роли в словаре `TYPE`. */
export type TypePresetName = keyof typeof TYPE;
