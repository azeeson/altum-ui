export const NON_DIGITS = /\D/g;
export const NON_ALNUM = /[^0-9A-Za-z]/g;

/**
 * Слоты `9`, литералы между ними и гид `_`.
 */
export type MaskPlan = {
	/** Число слотов `9` / `A`. */
	slots: number;
	/** В маске есть буквенно-цифровой слот `A`. */
	alnum: boolean;
	/** Цифры литералов до первого слота. */
	prefix: string;
	/** Литерал перед слотом `i`; последний элемент — хвост после последнего слота. */
	gaps: string[];
	/** Маска, где каждый `9` заменён на `_`. */
	guide: string;
};

/**
 * Разбирает маску на слоты и литералы между ними.
 * Гид — та же строка, где `9` заменён на `_`.
 */
export const compileMask = (mask: string): MaskPlan => {
	const gaps = [''];
	let alnum = false;
	for (let i = 0; i < mask.length; i += 1) {
		if (mask[i] === '9' || mask[i] === 'A') {
			if (mask[i] === 'A') alnum = true;
			gaps.push('');
		}
		else gaps[gaps.length - 1] += mask[i];
	}
	return {
		slots: gaps.length - 1,
		alnum,
		prefix: gaps[0].replace(NON_DIGITS, ''),
		gaps,
		guide: mask.replace(/[9A]/g, '_'),
	};
};

/**
 * Подставляет цифры в собранную маску.
 * Пустая строка оставляет ведущие литералы до первого слота.
 */
export const formatMask = (digits: string, plan: MaskPlan): string => {
	const count = Math.min(digits.length, plan.slots);
	let out = plan.gaps[0];
	for (let i = 0; i < count; i += 1) out += digits[i] + plan.gaps[i + 1];
	return out;
};

/**
 * Цифры литералов маски до первого слота `9` (например `7` в `+7 (999)…`).
 */
export const getStaticDigitsPrefix = (mask: string): string => compileMask(mask).prefix;

/**
 * Форматирует чистые цифры пользователя по маске (слот `9` = цифра).
 */
export const getFormattedValue = (inputValue: string, mask: string): string => (
	(() => {
		const plan = compileMask(mask);
		return formatMask(inputValue.replace(plan.alnum ? NON_ALNUM : NON_DIGITS, ''), plan);
	})()
);

/**
 * Хвост маски после уже отформатированного значения: `9` → `_`, литералы как есть.
 */
export const getRemainingGuides = (value: string, mask: string): string => (
	compileMask(mask).guide.slice(value.length)
);
