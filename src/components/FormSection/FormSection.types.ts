import type {ComponentPropsWithoutRef, ReactNode, Ref} from 'react';
import type {Bleed} from '../../types';
import type {Tone} from '../../types/tone';

/** Поверхность секции: прозрачная или elevated-карточка у `Group`. */
export type FormSectionVariant = 'card' | 'plain';

export type FormSectionRowAlign = 'start' | 'center';

export type FormSectionRowLayout = 'inline' | 'stacked';

/**
 * Свойства `FormSection` — семантическая секция настроек с заголовком и ритмом.
 */
export interface FormSectionProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
	/**
	 * Поверхность вложенных `FormSection.Group` (`data-variant` на корне).
	 * @default `'plain'`
	 */
	variant?: FormSectionVariant;
	/**
	 * Тонкие разделители между прямыми детьми групп (`data-divided` на корне).
	 */
	divided?: boolean;
	/**
	 * Только с `variant="plain"`: оптический выступ `Group` наружу через токены
	 * `--altum-bleed-{sm,md,lg}` (`margin-inline` и согласованный `padding-inline` у строк),
	 * чтобы текст и hover-фон оставались на одной оси с заголовком секции.
	 * @default `'none'`
	 */
	bleed?: Bleed;
	/**
	 * @deprecated Используй `bleed="lg"`. Только с `variant="plain"`: включает выступ
	 * `Group` на `--altum-bleed-lg` (`16px`).
	 */
	flush?: boolean;
	/** Заголовок секции (`h2`, uppercase). Связывает секцию через `aria-labelledby`. */
	title?: ReactNode;
	/** Текст под заголовком. */
	description?: ReactNode;
	/** Пояснение под группой (примечания, дисклеймеры). */
	footer?: ReactNode;
	children: ReactNode;
	/** DOM-узел `<section>`. */
	rootRef?: Ref<HTMLElement>;
}

/**
 * Свойства `FormSection.Group` — контейнер строк настроек.
 * Внешний вид задаёт `data-variant` / `data-divided` на `FormSection`.
 */
export interface FormSectionGroupProps extends ComponentPropsWithoutRef<'div'> {
	children: ReactNode;
	/** DOM-узел группы. */
	rootRef?: Ref<HTMLDivElement>;
}

/**
 * Свойства `FormSection.Group.Row` — подпись и контрол в inline/stacked компоновке.
 */
export interface FormSectionRowProps extends ComponentPropsWithoutRef<'div'> {
	/** Подпись строки. */
	label?: ReactNode;
	/** Подсказка под подписью (переносится, без ellipsis). */
	hint?: ReactNode;
	/** Связь с контролом (`label[htmlFor]`). Без пропа подпись — `span`. */
	htmlFor?: string;
	/**
	 * Компоновка строки: подпись и контрол в одну строку или контрол под подписью.
	 * @default `'inline'`
	 */
	layout?: FormSectionRowLayout;
	/**
	 * Выравнивание подписи и контрола в `inline`; `stacked` всегда выравнивается по началу.
	 * @default `'center'`
	 */
	align?: FormSectionRowAlign;
	/**
	 * Фиксированная ширина слота контрола (число → px) в `inline`.
	 * Одинаковое значение на соседних строках выравнивает правый край.
	 * В `stacked` слот занимает всю доступную ширину.
	 */
	controlWidth?: number | string;
	children: ReactNode;
	/** DOM-узел строки. */
	rootRef?: Ref<HTMLDivElement>;
}

/**
 * Свойства `FormSection.Group.Action` — кликабельная строка для модалки / аккордеона.
 */
export interface FormSectionActionProps extends Omit<
	ComponentPropsWithoutRef<'div'>,
	'title' | 'onClick'
> {
	/** Заголовок строки. */
	title: string;
	/** Описание под заголовком (под статусом, если он есть). */
	description?: ReactNode;
	/** Текущее значение справа перед шевроном. */
	value?: ReactNode;
	/**
	 * Статус под заголовком: цветная точка + текст
	 * (например «Не подтверждена»).
	 */
	status?: ReactNode;
	/** Тон точки и текста статуса. @default 'warning' */
	tone?: Tone;
	/** Иконка или медиа слева. */
	media?: ReactNode;
	/**
	 * Раскрытие аккордеона: поворачивает шеврон и ставит `aria-expanded`.
	 * Без пропа атрибут не выставляется.
	 */
	expanded?: boolean;
	onClick: () => void;
	/** DOM-узел кнопки-строки. */
	rootRef?: Ref<HTMLElement>;
}
