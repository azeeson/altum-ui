import {build} from 'esbuild';
import {brotliCompressSync, gzipSync} from 'node:zlib';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const external = ['react', 'react-dom', 'react/jsx-runtime'];
const components = ['Button', 'Chip', 'TextField', 'Listbox', 'Modal'];
const scenarios = [
	{name: 'theme', source: "import {ThemeProvider} from 'altum'; globalThis.altumConsumer = ThemeProvider;", gzip: 5500, brotli: 4700},
	{name: 'button', source: "import {Button} from 'altum'; globalThis.altumConsumer = Button;", gzip: 3850, brotli: 3350},
	...components.slice(1).map((component, index) => {
		const names = components.slice(0, index + 2);
		return {
			name: index === 3 ? 'representative-5' : `plus-${component.toLowerCase()}`,
			source: `import {${names.join(',')}} from 'altum'; globalThis.altumConsumer = [${names.join(',')}];`,
		};
	}),
	{name: 'core-form', source: "import {ThemeProvider, Button, TextField} from 'altum'; globalThis.altumConsumer = [ThemeProvider, Button, TextField];", gzip: 13500, brotli: 11900},
	{name: 'all', source: "import * as Altum from 'altum'; globalThis.altumConsumer = Altum;", gzip: 153000, brotli: 122500},
];
Object.assign(scenarios[2], {gzip: 6500, brotli: 5750});
Object.assign(scenarios[3], {gzip: 10900, brotli: 9700});
Object.assign(scenarios[4], {gzip: 17000, brotli: 15100});
Object.assign(scenarios[5], {gzip: 28700, brotli: 25000});
const incrementalLimits = {
	'plus-chip': {gzip: 2900, brotli: 2650},
	'plus-textfield': {gzip: 5000, brotli: 4500},
	'plus-listbox': {gzip: 6300, brotli: 5600},
	'representative-5': {gzip: 12100, brotli: 10000},
};
const failures = [];
const results = [];

for (const scenario of scenarios) {
	const result = await build({
		stdin: {contents: scenario.source, resolveDir: root, sourcefile: `${scenario.name}.js`},
		bundle: true,
		write: false,
		minify: true,
		treeShaking: true,
		format: 'esm',
		platform: 'browser',
		target: 'es2020',
		external,
		metafile: true,
	});
	const bytes = result.outputFiles[0].contents;
	const outputMeta = Object.values(result.metafile.outputs)[0];
	const retainedInputs = Object.entries(outputMeta.inputs).filter(([, value]) => value.bytesInOutput > 0);
	const actual = {
		raw: bytes.byteLength,
		gzip: gzipSync(bytes).byteLength,
		brotli: brotliCompressSync(bytes).byteLength,
	};
	results.push({name: scenario.name, ...actual});
	console.log(`${scenario.name}\traw=${actual.raw}\tgzip=${actual.gzip}/${scenario.gzip}\tbrotli=${actual.brotli}/${scenario.brotli}`);
	for (const format of ['gzip', 'brotli']) {
		const delta = actual[format] - scenario[format];
		if (delta > 0) failures.push(`${scenario.name} ${format}: actual=${actual[format]}, limit=${scenario[format]}, delta=+${delta}`);
	}
	if (scenario.name === 'button') {
		const required = ['dist/components/Button/Button.js', 'dist/components/Button/Button.module.css.js'];
		for (const input of required) {
			if (!retainedInputs.some(([name]) => name === input)) failures.push(`tree-shaking: отсутствует ${input}`);
		}
		const foreign = retainedInputs.map(([name]) => name).filter((name) => (
			/^dist\/components\//.test(name) && !name.startsWith('dist/components/Button/')
		));
		if (foreign.length > 0) failures.push(`tree-shaking: Button удерживает соседние components: ${foreign.join(', ')}`);
	}
}

for (let index = 2; index < results.length - 2; index += 1) {
	const current = results[index];
	const previous = results[index - 1];
	const limits = incrementalLimits[current.name];
	const delta = {
		raw: current.raw - previous.raw,
		gzip: current.gzip - previous.gzip,
		brotli: current.brotli - previous.brotli,
	};
	console.log(`incremental ${components[index - 1]}\traw=${delta.raw}\tgzip=${delta.gzip}/${limits.gzip}\tbrotli=${delta.brotli}/${limits.brotli}`);
	for (const format of ['gzip', 'brotli']) {
		if (delta[format] > limits[format]) {
			failures.push(`incremental ${components[index - 1]} ${format}: actual=${delta[format]}, limit=${limits[format]}, delta=+${delta[format] - limits[format]}`);
		}
	}
}

if (failures.length > 0) throw new Error(failures.join('\n'));
console.log('size-limit и tree-shaking: все бюджеты соблюдены, Button не удерживает соседние components');
