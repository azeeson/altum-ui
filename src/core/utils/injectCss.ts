let sharedSheet: CSSStyleSheet | null = null;
const injected = new Map<string, string>();
const LAYER_ORDER = '@layer altum.reset, altum.tokens, altum.base, altum.recipes, altum.components, altum.overrides;';

function ensureSheet(): CSSStyleSheet | null {
	if (typeof document === 'undefined') return null;
	if (!sharedSheet || !document.adoptedStyleSheets.includes(sharedSheet)) {
		sharedSheet = new CSSStyleSheet();
		document.adoptedStyleSheets = [...document.adoptedStyleSheets, sharedSheet];
		sharedSheet.insertRule(LAYER_ORDER, 0);
		for (const [rule, layer] of injected) {
			sharedSheet.insertRule(`@layer altum.${layer}{${rule}}`, sharedSheet.cssRules.length);
		}
	}
	return sharedSheet;
}

export function injectCss(css: string, layer = 'components'): void {
	const sheet = ensureSheet();
	if (!sheet || typeof css !== 'string' || injected.has(css)) return;
	injected.set(css, layer);
	sheet.insertRule(`@layer altum.${layer}{${css}}`, sheet.cssRules.length);
}

/** Вставить CSS, который уже содержит собственный `@layer`-блок (tokens.css). */
export function injectCssRaw(css: string): void {
	const sheet = ensureSheet();
	if (!sheet || typeof css !== 'string' || injected.has(css)) return;
	injected.set(css, '');
	sheet.insertRule(css, sheet.cssRules.length);
}
