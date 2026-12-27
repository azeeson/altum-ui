import path from 'path';
import {Buffer} from 'node:buffer';
import {fileURLToPath} from 'url';
import fs from 'node:fs';
import resolve from '@rollup/plugin-node-resolve';
import browserslist from 'browserslist';
import {browserslistToTargets, transform} from 'lightningcss';
import esbuild from 'rollup-plugin-esbuild';
import postcss from 'rollup-plugin-postcss';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname);
const distDir = path.join(root, 'dist');

const externals = ['react', 'react-dom', 'react/jsx-runtime'];
const lightningTargets = browserslistToTargets(browserslist());

const entryInputs = {
	index: path.join(root, 'src/index.ts'),
	'entries/hooks': path.join(root, 'src/entries/hooks.ts'),
	'entries/utils': path.join(root, 'src/entries/utils.ts'),
	'entries/icons': path.join(root, 'src/entries/icons.ts'),
	'entries/locales': path.join(root, 'src/entries/locales.ts'),
};

function lightningCss() {
	return {
		postcssPlugin: 'lightningcss',
		OnceExit(root, {result}) {
			const {code} = transform({
				filename: result.opts.from ?? 'input.css',
				code: Buffer.from(root.toString()),
				minify: true,
				targets: lightningTargets,
				sourceMap: false,
			});
			root.removeAll();
			root.append(code.toString());
		},
	};
}

/** @type {import('rollup').RollupOptions} */
const config = {
	input: entryInputs,
	external: externals,
	plugins: [
		{
			name: 'clean-dist',
			buildStart() {
				fs.rmSync(distDir, {recursive: true, force: true});
			},
		},
		resolve({
			extensions: ['.ts', '.tsx', '.js', '.jsx'],
		}),
		{
			name: 'reject-dev-only-modules',
			resolveId(source) {
				if (
					/\.stories(\.module)?\.(css|[cm]?[jt]sx?)$/.test(source)
					|| /(^|\/)test-stories(\/|$)/.test(source)
					|| /(^|\/)Examples(\/|$)/.test(source)
				) {
					throw new Error(`Модуль только для разработки не должен попадать в бандл библиотеки: ${source}`);
				}
				return null;
			},
		},
		esbuild({
			include: /\.(?:[jt]sx?|json)$/,
			exclude: /node_modules/,
			target: 'es2020',
			jsx: 'automatic',
			minify: true,
			legalComments: 'none',
			define: {
				'process.env.NODE_ENV': JSON.stringify('production'),
			},
			tsconfig: path.join(root, 'tsconfig.json'),
		}),
		postcss({
			modules: {
				generateScopedName: '[hash:base64:5]',
			},
			autoModules: (id) => id.endsWith('.module.css'),
			extract: false,
			plugins: [lightningCss()],
			inject: (cssVariableName, id) => {
				const fromDir = path.dirname(id);
				const injectFile = path.join(root, 'src/core/utils/injectCss.ts');
				let rel = path.relative(fromDir, injectFile).replace(/\\/g, '/');
				if (!rel.startsWith('.')) rel = `./${rel}`;
				rel = rel.replace(/\.ts$/, '.js');
				if (id.endsWith(`${path.sep}styles${path.sep}tokens.css`)) {
					return `import {injectCssRaw} from '${rel}';injectCssRaw(${cssVariableName});`;
				}
				const layer = id.endsWith(`${path.sep}styles${path.sep}focusRing.module.css`)
					? 'overrides'
					: id.includes(`${path.sep}styles${path.sep}`)
						? 'recipes'
						: id.includes(`${path.sep}base${path.sep}`)
							? 'base'
							: 'components';
				return `import {injectCss} from '${rel}';injectCss(${cssVariableName}, '${layer}');`;
			},
		}),
	],
	output: {
		dir: distDir,
		format: 'esm',
		preserveModules: true,
		preserveModulesRoot: path.join(root, 'src'),
		sourcemap: false,
		hoistTransitiveImports: false,
		generatedCode: {
			constBindings: true,
		},
		banner(chunk) {
			const name = chunk.name.replace(/\\/g, '/');
			if (
				name === 'index'
				|| name === 'entries/hooks'
				|| name === 'locales/localeContext'
				|| name.startsWith('components/')
				|| name.startsWith('base/')
				|| name.startsWith('hooks/')
			) {
				return '\'use client\';';
			}
			return '';
		},
	},
	treeshake: {
		moduleSideEffects: (id, external) => (
			external
			|| id.endsWith('.css')
			|| id.endsWith('.module.css')
		),
		propertyReadSideEffects: false,
		unknownGlobalSideEffects: false,
		tryCatchDeoptimization: false,
	},
};

export default config;
