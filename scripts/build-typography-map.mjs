import { readFileSync, writeFileSync } from 'node:fs';
import { URL } from 'node:url';

const source = new URL('../typography-map.json', import.meta.url);
const target = new URL('../typography-map.data.js', import.meta.url);
const data = JSON.parse(readFileSync(source, 'utf8'));
writeFileSync(target, `globalThis.ALTUM_TYPOGRAPHY_MAP = ${JSON.stringify(data)};\n`);
