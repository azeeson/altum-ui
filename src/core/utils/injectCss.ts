import {CSS_SHRINK_TOKENS} from './cssShrinkTokens';

let sharedSheet: CSSStyleSheet | null = null;
let sharedStyle: HTMLStyleElement | null = null;
let sheetCss = '';

/**
 * Разворачивает control-символы `\x01…` в исходные CSS-подстроки (сборка symbol-shrink).
 */
function expandCss(css: string): string {
	// eslint-disable-next-line no-control-regex -- \x01-\x1E are intentional symbol-shrink placeholders.
	return css.replace(/[\x01-\x1E]/g, (ch) => CSS_SHRINK_TOKENS[ch.charCodeAt(0) - 1] ?? '');
}

function supportsConstructedSheets(): boolean {
	return typeof CSSStyleSheet !== 'undefined'
		&& typeof CSSStyleSheet.prototype.replaceSync === 'function'
		&& 'adoptedStyleSheets' in document;
}

/**
 * Инжект CSS Modules в общий constructed stylesheet, а при отсутствии поддержки — в общий
 * `<style data-altum>` в document.head. Слой `altum` ниже обычного CSS приложения:
 * один класс в `className` перекрывает размер и hover `Button` и статус `Chip`.
 */
export function injectCss(css: string): void {
	if (typeof document === 'undefined') return;
	const layerCss = `@layer altum{${expandCss(css)}}`;

	if (supportsConstructedSheets()) {
		if (!sharedSheet) {
			sharedSheet = new CSSStyleSheet();
			document.adoptedStyleSheets = [...document.adoptedStyleSheets, sharedSheet];
		}
		sheetCss += layerCss;
		sharedSheet.replaceSync(sheetCss);
		return;
	}

	if (!sharedStyle?.isConnected) {
		sharedStyle = document.head.querySelector<HTMLStyleElement>('style[data-altum]');
		if (!sharedStyle) {
			sharedStyle = document.createElement('style');
			sharedStyle.setAttribute('data-altum', '');
			document.head.appendChild(sharedStyle);
		}
	}
	sharedStyle.textContent = `${sharedStyle.textContent ?? ''}${layerCss}`;
}
