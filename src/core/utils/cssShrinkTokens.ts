import cssShrinkCore from './cssShrinkTokens.json';

/**
 * Словарь для symbol-shrink CSS на сборке (см. `cssSymbolShrinkPlugin` в rollup.config.mjs).
 * Общий источник — `cssShrinkTokens.json`; не больше 30 строк: плейсхолдеры `\x01`…`\x1E`.
 * Выход за `\x1E` даёт печатаемые ASCII (пробел, `!`, `"`) и ломает CSS при expand.
 */
export const CSS_SHRINK_MAX_TOKENS = 30;

export const CSS_SHRINK_TOKENS: readonly string[] = cssShrinkCore;
