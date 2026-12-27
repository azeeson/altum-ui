#!/usr/bin/env node
/**
 * Codemod Altum v2 → v3: variant → tone / appearance для JSX-вызовов
 * Button, ButtonIcon, Alert, Chip, Badge, Item, ButtonGroup, PopupSwitch.
 *
 *   node scripts/codemod-v3.mjs            # применить
 *   node scripts/codemod-v3.mjs --dry-run  # только отчёт
 *
 * Статические строковые variant переписываются автоматически. Динамические
 * выражения, `variant="link"`, args/argTypes storybook и типы выводятся в отчёт
 * для ручной миграции.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import ts from 'typescript';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DRY = process.argv.includes('--dry-run');
const TARGETS = new Set(['Button', 'ButtonIcon', 'Alert', 'Chip', 'Badge', 'Item', 'ButtonGroup', 'PopupSwitch']);

const MAPS = {
	Button: {
		defaults: {tone: 'brand', appearance: 'solid'},
		variants: {
			primary: {tone: 'brand', appearance: 'solid'},
			tinted: {tone: 'brand', appearance: 'soft'},
			secondary: {tone: 'neutral', appearance: 'outline'},
			ghost: {tone: 'neutral', appearance: 'ghost'},
			danger: {tone: 'danger', appearance: 'solid'},
			danger_tinted: {tone: 'danger', appearance: 'soft'},
			'danger-tinted': {tone: 'danger', appearance: 'soft'},
		},
	},
	ButtonGroup: {
		defaults: {tone: 'neutral', appearance: 'outline'},
		variants: {
			secondary: {tone: 'neutral', appearance: 'outline'},
			primary: {tone: 'brand', appearance: 'solid'},
			tinted: {tone: 'brand', appearance: 'soft'},
			ghost: {tone: 'neutral', appearance: 'ghost'},
			danger: {tone: 'danger', appearance: 'solid'},
			danger_tinted: {tone: 'danger', appearance: 'soft'},
			'danger-tinted': {tone: 'danger', appearance: 'soft'},
		},
	},
	Alert: {
		defaults: {tone: 'info'},
		variants: {
			info: {tone: 'info'},
			success: {tone: 'success'},
			warning: {tone: 'warning'},
			error: {tone: 'danger'},
		},
	},
	Chip: {
		defaults: {tone: 'neutral', appearance: 'soft'},
		variants: {
			soft: {tone: 'neutral', appearance: 'soft'},
			secondary: {tone: 'neutral', appearance: 'soft'},
			outline: {tone: 'neutral', appearance: 'outline'},
			primary: {tone: 'brand', appearance: 'soft'},
			tinted: {tone: 'brand', appearance: 'soft'},
			success: {tone: 'success', appearance: 'soft'},
			info: {tone: 'info', appearance: 'soft'},
			warning: {tone: 'warning', appearance: 'soft'},
			error: {tone: 'danger', appearance: 'soft'},
		},
	},
	Badge: {
		defaults: {tone: 'danger', appearance: 'soft'},
		variants: {
			soft: {tone: 'danger', appearance: 'soft'},
			outline: {tone: 'danger', appearance: 'outline'},
			solid: {tone: 'danger', appearance: 'solid'},
			error: {tone: 'danger', appearance: 'soft'},
			success: {tone: 'success', appearance: 'soft'},
			info: {tone: 'info', appearance: 'soft'},
			warning: {tone: 'warning', appearance: 'soft'},
			primary: {tone: 'brand', appearance: 'soft'},
			secondary: {tone: 'neutral', appearance: 'soft'},
		},
	},
	Item: {
		defaults: {tone: 'neutral', appearance: 'ghost'},
		variants: {
			ghost: {tone: 'neutral', appearance: 'ghost'},
			plain: {tone: 'neutral', appearance: 'ghost'},
			outlined: {tone: 'neutral', appearance: 'outline'},
			secondary: {tone: 'neutral', appearance: 'soft'},
			tinted: {tone: 'brand', appearance: 'soft'},
			muted: {tone: 'neutral', appearance: 'soft'},
			glass: {tone: 'neutral', appearance: 'soft'},
			overlay: {tone: 'neutral', appearance: 'soft'},
			elevated: {tone: 'neutral', appearance: 'soft'},
			floating: {tone: 'neutral', appearance: 'soft'},
		},
	},
	PopupSwitch: {
		defaults: {tone: 'neutral', appearance: 'outline'},
		variants: {
			secondary: {tone: 'neutral', appearance: 'outline'},
			tinted: {tone: 'brand', appearance: 'soft'},
			ghost: {tone: 'neutral', appearance: 'ghost'},
			primary: {tone: 'brand', appearance: 'solid'},
			danger: {tone: 'danger', appearance: 'solid'},
			danger_tinted: {tone: 'danger', appearance: 'soft'},
		},
	},
};

MAPS.ButtonIcon = MAPS.Button;

function staticAttributes(component, variant) {
	if (component === 'Badge' && variant === 'dot') return ['dot'];
	const map = MAPS[component];
	const full = map?.variants[variant];
	if (!full) return undefined;
	return Object.entries(full)
		.filter(([key, value]) => map.defaults[key] !== value)
		.map(([key, value]) => `${key}='${value}'`);
}

function expressionMapping(component, node) {
	const map = MAPS[component];
	if (!map) return null;
	const variants = new Set();
	function collect(current) {
		if (ts.isStringLiteral(current)) {
			variants.add(current.text);
			return true;
		}
		if (ts.isConditionalExpression(current)) {
			return collect(current.whenTrue) && collect(current.whenFalse);
		}
		if (ts.isParenthesizedExpression(current)) return collect(current.expression);
		return false;
	}
	if (!collect(node)) return null;
	for (const variant of variants) {
		if (!map.variants[variant]) return null;
	}
	const attrs = {};
	for (const attr of ['tone', 'appearance']) {
		const values = new Set();
		function transform(current) {
			if (ts.isStringLiteral(current)) {
				const value = map.variants[current.text]?.[attr];
				if (value === undefined) return null;
				values.add(value);
				return `'${value}'`;
			}
			if (ts.isConditionalExpression(current)) {
				const head = transform(current.whenTrue);
				const tail = transform(current.whenFalse);
				if (head == null || tail == null) return null;
				return `${current.condition.getText(node.getSourceFile())} ? ${head} : ${tail}`;
			}
			if (ts.isParenthesizedExpression(current)) {
				const inner = transform(current.expression);
				return inner == null ? null : `(${inner})`;
			}
			return null;
		}
		const expression = transform(node);
		if (expression == null) continue;
		if (values.size === 1) {
			if (map.defaults[attr] !== [...values][0]) attrs[attr] = `'${[...values][0]}'`;
		} else {
			attrs[attr] = `{${expression}}`;
		}
	}
	return attrs;
}

function walk(dir, acc = []) {
	for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
		if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'types') continue;
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) walk(full, acc);
		else if (full.endsWith('.tsx')) acc.push(full);
	}
	return acc;
}

const report = [];
const files = [...walk(path.join(ROOT, 'src')), ...walk(path.join(ROOT, 'tests')), ...walk(path.join(ROOT, 'demo'))];
for (const file of files) {
	const source = fs.readFileSync(file, 'utf8');
	const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
	const edits = [];
	const manual = [];
	function visit(node) {
		if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
			const component = node.tagName.getText(sf);
			if (TARGETS.has(component)) {
				const attributes = node.attributes.properties;
				const names = new Set(attributes.filter(ts.isJsxAttribute).map((a) => a.name.getText(sf)));
				for (const attribute of attributes) {
					if (!ts.isJsxAttribute(attribute) || attribute.name.getText(sf) !== 'variant') continue;
					const pos = source.indexOf('\n', attribute.getStart(sf));
					const line = sf.getLineAndCharacterOfPosition(attribute.getStart(sf)).line + 1;
					const init = attribute.initializer;
					if (!init) {
						manual.push(`${path.relative(ROOT, file)}:${line} ${component} — пустой variant`);
						continue;
					}
					let mapped;
					if (ts.isStringLiteral(init)) {
						const variant = init.text;
						if ((component === 'Button' || component === 'ButtonIcon') && variant === 'link') {
							manual.push(`${path.relative(ROOT, file)}:${line} ${component} variant="link" → <Link as="button">`);
							continue;
						}
						mapped = staticAttributes(component, variant);
						if (mapped === undefined) {
							manual.push(`${path.relative(ROOT, file)}:${line} ${component} — неизвестный variant="${variant}"`);
							continue;
						}
						mapped = mapped.filter((item) => {
							const key = item.startsWith('dot') ? 'dot' : item.match(/^([a-z]+)=/)?.[1];
							return key ? !names.has(key) : true;
						});
					} else if (ts.isJsxExpression(init) && init.expression) {
						const expression = init.expression;
						const attrs = expressionMapping(component, expression);
						if (!attrs) {
							manual.push(`${path.relative(ROOT, file)}:${line} ${component} — динамический variant: ${expression.getText(sf)}`);
							continue;
						}
						mapped = Object.entries(attrs)
							.filter(([key]) => !names.has(key))
							.map(([key, value]) => `${key}=${value}`);
					} else {
						manual.push(`${path.relative(ROOT, file)}:${line} ${component} — динамический variant`);
						continue;
					}
					edits.push({
						start: attribute.getStart(sf),
						end: attribute.getEnd(),
						text: mapped.join(' '),
					});
				}
			}
		}
		ts.forEachChild(node, visit);
	}
	visit(sf);
	if (edits.length > 0) {
		let output = source;
		for (const edit of edits.sort((a, b) => b.start - a.start)) {
			output = `${output.slice(0, edit.start)}${edit.text}${output.slice(edit.end)}`;
		}
		if (!DRY) fs.writeFileSync(file, output);
		report.push(`${path.relative(ROOT, file)}: ${edits.length} замен`);
	}
	for (const item of manual) report.push(`MANUAL ${item}`);
}
console.log(report.join('\n'));
