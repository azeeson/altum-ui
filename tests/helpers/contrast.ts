export interface RgbaColor {
	red: number;
	green: number;
	blue: number;
	alpha: number;
}

export interface ContrastMeasurement {
	ratio: number;
	foreground: RgbaColor;
	background: RgbaColor;
	diagnostic: string;
}

const OPAQUE_CANVAS: RgbaColor = {
	red: 255,
	green: 255,
	blue: 255,
	alpha: 1,
};

function clamp(value: number, minimum: number, maximum: number): number {
	return Math.min(maximum, Math.max(minimum, value));
}

function parseChannel(token: string, colorFunction: 'rgb' | 'srgb'): number {
	const percent = token.endsWith('%');
	const value = Number(percent ? token.slice(0, -1) : token);
	if (!Number.isFinite(value)) throw new Error(`Invalid color channel "${token}"`);
	const scaled = percent ? value * 2.55 : value * (colorFunction === 'srgb' ? 255 : 1);
	return clamp(scaled, 0, 255);
}

function parseAlpha(token: string | undefined): number {
	if (token === undefined) return 1;
	const percent = token.endsWith('%');
	const value = Number(percent ? token.slice(0, -1) : token);
	if (!Number.isFinite(value)) throw new Error(`Invalid alpha channel "${token}"`);
	return clamp(percent ? value / 100 : value, 0, 1);
}

function parseFunctionalColor(body: string, colorFunction: 'rgb' | 'srgb'): RgbaColor {
	const slashParts = body.split('/');
	if (slashParts.length > 2) throw new Error(`Invalid color "${body}"`);
	const channels = slashParts[0].trim().split(/[\s,]+/).filter(Boolean);
	let alphaToken = slashParts[1]?.trim();
	if (alphaToken === undefined && channels.length === 4) alphaToken = channels.pop();
	if (channels.length !== 3 || alphaToken === '') throw new Error(`Invalid color "${body}"`);
	return {
		red: parseChannel(channels[0], colorFunction),
		green: parseChannel(channels[1], colorFunction),
		blue: parseChannel(channels[2], colorFunction),
		alpha: parseAlpha(alphaToken),
	};
}

export function parseColor(cssColor: string): RgbaColor {
	const value = cssColor.trim();
	if (/^transparent$/i.test(value)) return {
		...OPAQUE_CANVAS,
		alpha: 0,
	};
	const rgb = value.match(/^rgba?\((.*)\)$/i);
	if (rgb) return parseFunctionalColor(rgb[1], 'rgb');
	const srgb = value.match(/^color\(\s*srgb\s+(.+)\)$/i);
	if (srgb) return parseFunctionalColor(srgb[1], 'srgb');
	throw new Error(`Unsupported CSS color "${cssColor}"; expected rgb/rgba or color(srgb ...)`);
}

export function sourceOver(foreground: RgbaColor, background: RgbaColor): RgbaColor {
	const alpha = foreground.alpha + background.alpha * (1 - foreground.alpha);
	if (alpha === 0) return {
		...OPAQUE_CANVAS,
		alpha: 0,
	};
	const channel = (foregroundChannel: number, backgroundChannel: number) => (
		(foregroundChannel * foreground.alpha
			+ backgroundChannel * background.alpha * (1 - foreground.alpha)) / alpha
	);
	return {
		red: channel(foreground.red, background.red),
		green: channel(foreground.green, background.green),
		blue: channel(foreground.blue, background.blue),
		alpha,
	};
}

export function effectiveBackground(ancestorBackgrounds: readonly string[]): RgbaColor {
	let result = OPAQUE_CANVAS;
	for (let index = ancestorBackgrounds.length - 1; index >= 0; index -= 1) {
		result = sourceOver(parseColor(ancestorBackgrounds[index]), result);
	}
	return result;
}

export function relativeLuminance(color: RgbaColor): number {
	const linearize = (channel: number) => {
		const value = channel / 255;
		return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
	};
	return 0.2126 * linearize(color.red)
		+ 0.7152 * linearize(color.green)
		+ 0.0722 * linearize(color.blue);
}

export function contrastRatio(foreground: RgbaColor, background: RgbaColor): number {
	if (background.alpha !== 1) throw new Error('Contrast background must be opaque');
	const foregroundOverBackground = sourceOver(foreground, background);
	const lighter = Math.max(relativeLuminance(foregroundOverBackground), relativeLuminance(background));
	const darker = Math.min(relativeLuminance(foregroundOverBackground), relativeLuminance(background));
	return (lighter + 0.05) / (darker + 0.05);
}

function formatColor(color: RgbaColor): string {
	const channel = (value: number) => Number(value.toFixed(2));
	return `rgba(${channel(color.red)}, ${channel(color.green)}, ${channel(color.blue)}, ${channel(color.alpha)})`;
}

export function measureContrast(
	subject: string,
	foregroundCss: string,
	background: RgbaColor,
	minimum: number,
): ContrastMeasurement {
	const foreground = parseColor(foregroundCss);
	const ratio = contrastRatio(foreground, background);
	return {
		ratio,
		foreground,
		background,
		diagnostic: `${subject}: ${ratio.toFixed(3)}:1, минимум ${minimum}:1; `
			+ `foreground=${foregroundCss} → ${formatColor(foreground)}; `
			+ `background=${formatColor(background)}`,
	};
}
