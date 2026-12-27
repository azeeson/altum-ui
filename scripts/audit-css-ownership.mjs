#!/usr/bin/env node
/**
 * Проверяет владение CSS:
 * - TSX может импортировать только `./Something.module.css` из своей папки
 *   или общий рецепт из `src/styles/*.module.css`
 * - Нет CSS в src/components/common/**
 * - Нет `composes:` у CSS Modules
 *
 * Использование: node scripts/audit-css-ownership.mjs
 * Код выхода 1 при нарушениях.
 */
import fs from 'node:fs';
import path from 'node:path';

const SRC = path.resolve('src');
const STYLES_DIR = path.join(SRC, 'styles');
const violations = [];

function walk(dir, acc = []) {
	if (!fs.existsSync(dir)) return acc;
	for (const name of fs.readdirSync(dir)) {
		const p = path.join(dir, name);
		if (fs.statSync(p).isDirectory()) walk(p, acc);
		else acc.push(p);
	}
	return acc;
}

const allFiles = walk(SRC);

// 1) Запрещённые места для CSS
for (const file of allFiles) {
	const rel = path.relative(SRC, file);
	if (!file.endsWith('.css')) continue;
	if (rel.startsWith(`components${path.sep}common${path.sep}`)) {
		violations.push(`Запрещённый CSS в common: src/${rel}`);
	}
	if (rel.startsWith(`styles${path.sep}`) || rel === 'styles') {
		if (!file.endsWith('.module.css') && rel !== `styles${path.sep}tokens.css`) {
			violations.push(`В src/styles допустимы только *.module.css и сгенерированный tokens.css: src/${rel}`);
		}
	}
}

// 2) Без composes
for (const file of allFiles) {
	if (!file.endsWith('.css')) continue;
	const text = fs.readFileSync(file, 'utf8');
	if (/\bcomposes\s*:/.test(text)) {
		violations.push(`Найден composes: ${path.relative(process.cwd(), file)}`);
	}
}

// 3) Импорты .module.css из чужой папки в TS/TSX (кроме src/styles)
const importRe = /from\s+['"]([^'"]+\.module\.css)['"]/g;
for (const file of allFiles) {
	if (!/\.(tsx?|jsx?)$/.test(file)) continue;
	// Внутренние test-stories могут ссылаться на CSS продукта (например Listbox).
	if (file.includes(`${path.sep}test-stories${path.sep}`)) continue;
	const text = fs.readFileSync(file, 'utf8');
	const fileDir = path.dirname(file);
	let match;
	while ((match = importRe.exec(text)) !== null) {
		const spec = match[1];
		const resolved = path.resolve(fileDir, spec);
		const resolvedDir = path.dirname(resolved);
		if (resolvedDir === fileDir) continue;
		const isSharedRecipe = resolvedDir === STYLES_DIR && resolved.endsWith('.module.css');
		if (!isSharedRecipe) {
			violations.push(
				`Импорт CSS из чужой папки: ${path.relative(process.cwd(), file)} → ${spec}`,
			);
		}
	}
}

// 4) Пространство токенов: --altum-* публичные, --local-* приватные (HEX только в ThemeProvider)
const TOKEN_RE = /--[a-zA-Z_][a-zA-Z0-9-]*/g;
const LOCAL_TOKEN_RE = /^--_(?:bg|fg|bd|bd-hover|bd-selected|sh|tone|tone-fg|soft-tone|solid-fg|outline-bd|outline-bd-hover|outline-bd-selected|chip-tone|state-tint|h|px|fs|gap|icon|bleed)$/;
const HEX_RE = /#[0-9a-fA-F]{3,8}\b/;
for (const file of allFiles) {
	if (!file.endsWith('.css')) continue;
	const rel = path.relative(process.cwd(), file);
	if (rel.includes(`${path.sep}Examples${path.sep}`)) continue;
	if (rel.includes('.stories.module.css')) continue;
	const isTheme = rel.includes(`${path.sep}ThemeProvider${path.sep}`)
		|| rel.endsWith(`${path.sep}styles${path.sep}tokens.css`);
	const text = fs.readFileSync(file, 'utf8');
	if (!isTheme && HEX_RE.test(text.replace(/\/\*[\s\S]*?\*\//g, ''))) {
		violations.push(`HEX/RGB вне ThemeProvider: ${rel}`);
	}
	const uncommented = text.replace(/\/\*[\s\S]*?\*\//g, '');
	if (!isTheme && /rgba?\(/.test(uncommented)) {
		violations.push(`RGB/RGBA литерал вне ThemeProvider: ${rel}`);
	}
	if (/\btransition\s*:\s*all\b/.test(uncommented)) {
		violations.push(`Запрещён transition: all: ${rel}`);
	}
	if (/(?:margin-left|margin-inline-start)\s*:\s*-1px/.test(uncommented)) {
		violations.push(`Запрещён -1px overlap (FieldGroup/ButtonGroup — общая рамка): ${rel}`);
	}
	if (/\bdashed\b/.test(uncommented) && !rel.endsWith(`${path.sep}UploadZone.module.css`)) {
		violations.push(`dashed разрешён только UploadZone: ${rel}`);
	}
	const tokens = text.match(TOKEN_RE) ?? [];
	for (const token of tokens) {
		if (!token.startsWith('--altum-') && !token.startsWith('--local-') && !LOCAL_TOKEN_RE.test(token)) {
			violations.push(`Токен не --altum-* / --local-* / разрешённый --_ ${token} в ${rel}`);
		}
	}
}

if (violations.length) {
	console.error(`Аудит владения CSS не пройден (${violations.length}):\n`);
	for (const v of violations) console.error(`  • ${v}`);
	process.exit(1);
}

console.log('Аудит владения CSS пройден.');
