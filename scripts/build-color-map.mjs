import { readFileSync, writeFileSync } from 'node:fs';
import { URL } from 'node:url';

const source = new URL('../color-map.json', import.meta.url);
const proposedSource = new URL('../color-map.proposed.json', import.meta.url);
const target = new URL('../color-map.data.js', import.meta.url);
const data = JSON.parse(readFileSync(source, 'utf8'));
let proposed = null;
try {
	proposed = JSON.parse(readFileSync(proposedSource, 'utf8'));
} catch {
	proposed = null;
}
writeFileSync(
	target,
	`globalThis.ALTUM_COLOR_MAP = ${JSON.stringify(data)};\n`
	+ (proposed ? `globalThis.ALTUM_COLOR_MAP_PROPOSED = ${JSON.stringify(proposed)};\n` : ''),
);
