/**
 * Storybook-сборка не использует `injectCss` из rollup-контракта, поэтому
 * оборачивает CSS в те же `@layer altum.*`, что и библиотека. Это держит
 * dev/тестовый стенд на том же порядке каскада, что и production.
 */
const ORDER = '@layer altum.reset, altum.tokens, altum.base, altum.recipes, altum.components, altum.overrides;';

function layerFor(file) {
	if (!file.includes('/src/') && !file.includes('\\src\\')) return null;
	const normalized = file.replace(/\\/g, '/');
	if (normalized.endsWith('/styles/tokens.css')) return 'tokens';
	if (normalized.endsWith('/styles/focusRing.module.css')) return 'overrides';
	if (normalized.includes('/styles/')) return 'recipes';
	if (normalized.includes('/base/')) return 'base';
	return 'components';
}

module.exports = function altumLayersLoader(source) {
	const layer = layerFor(this.resourcePath);
	if (!layer) return source;
	// tokens.css уже содержит собственный @layer altum.tokens.
	if (layer === 'tokens' && source.includes('@layer altum.tokens')) {
		return `${ORDER}\n${source}`;
	}
	return `${ORDER}\n@layer altum.${layer} {\n${source}\n}\n`;
};
