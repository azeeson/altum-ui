import type {
	ColorSwatchGroupProps,
} from './ColorSwatchGroup.types';
export type {
	ColorSwatchGroupProps,
} from './ColorSwatchGroup.types';

import {useCallback, useMemo, type CSSProperties} from 'react';
import styles from './ColorSwatchGroup.module.css';
import unstyled from '../../styles/unstyledControl.module.css';
import {cn} from '../../core/utils/cn';
import {SelectionGroup, type SelectionGroupProps} from '../../base/SelectionGroup';
import {IconCheckmark} from '../../icons/icons/IconCheckmark';

type ParsedColor = readonly [number, number, number, number];
type CheckmarkTone = 'dark' | 'light';

function parseHexColor(color: string): ParsedColor | null {
	const match = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(color.trim());
	if (!match) return null;
	const hex = match[1].length === 3
		? match[1].split('').map((channel) => channel + channel).join('')
		: match[1];
	return [
		Number.parseInt(hex.slice(0, 2), 16),
		Number.parseInt(hex.slice(2, 4), 16),
		Number.parseInt(hex.slice(4, 6), 16),
		1,
	];
}

function parseChannel(value: string): number | null {
	const percentage = value.endsWith('%');
	const parsed = Number(percentage ? value.slice(0, -1) : value);
	if (!Number.isFinite(parsed)) return null;
	const channel = percentage ? parsed * 2.55 : parsed;
	return channel >= 0 && channel <= 255 ? channel : null;
}

function parseAlpha(value: string | undefined): number | null {
	if (value === undefined) return 1;
	const percentage = value.endsWith('%');
	const parsed = Number(percentage ? value.slice(0, -1) : value);
	if (!Number.isFinite(parsed)) return null;
	const alpha = percentage ? parsed / 100 : parsed;
	return alpha >= 0 && alpha <= 1 ? alpha : null;
}

function parseRgbColor(color: string): ParsedColor | null {
	const match = /^rgba?\(\s*([^,\s]+)\s*,\s*([^,\s]+)\s*,\s*([^,\s]+)(?:\s*,\s*([^,\s]+))?\s*\)$/i.exec(color.trim());
	if (!match) return null;
	const red = parseChannel(match[1]);
	const green = parseChannel(match[2]);
	const blue = parseChannel(match[3]);
	const alpha = parseAlpha(match[4]);
	if (red === null || green === null || blue === null || alpha === null) return null;
	return [
		red,
		green,
		blue,
		alpha
	];
}

function getCheckmarkTone(color: string): CheckmarkTone {
	const parsed = parseHexColor(color) ?? parseRgbColor(color);
	if (!parsed) return 'light';
	const [
		red,
		green,
		blue,
		alpha
	] = parsed;
	const onWhite = (channel: number) => channel * alpha + 255 * (1 - alpha);
	const brightness = (
		onWhite(red) * 299
		+ onWhite(green) * 587
		+ onWhite(blue) * 114
	) / 1000;
	return brightness >= 128 ? 'dark' : 'light';
}

/**
 * Группа цветовых swatch-кнопок для выбора одного значения из палитры.
 * Выбор — `SelectionGroup`, вид точки — `customRenderOption`.
 *
 * @component
 * @example
 * <ColorSwatchGroup colors={['#ef4444', '#22c55e']} value={color} onChange={setColor} />
 */
export function ColorSwatchGroup({
	colors,
	value,
	onChange,
	size = 'md',
	showCheckmark = false,
	label,
	'aria-label': ariaLabel,
	className,
	readOnly = false,
	disabled = false,
	rootRef,
	...rest
}: ColorSwatchGroupProps) {
	const options = useMemo(() => colors.map((color) => ({
		value: color,
		label: color,
	})), [colors]);
	const renderSwatch = useCallback<NonNullable<SelectionGroupProps['customRenderOption']>>((option, {selected, optionProps}) => (
		<button
			type='button'
			{...optionProps}
			aria-label={option.value}
			className={cn(unstyled.control, styles.swatch)}
			data-checkmark={showCheckmark && selected ? getCheckmarkTone(option.value) : undefined}
			style={{'--altum-swatch-color': option.value} as CSSProperties}
		>
			{showCheckmark && selected ? (
				<IconCheckmark aria-hidden className={styles.checkmark} />
			) : null}
		</button>
	), [showCheckmark]);

	return (
		<SelectionGroup
			{...rest}
			rootRef={rootRef}
			type='radio'
			aria-label={ariaLabel ?? label}
			className={cn(styles.group, className)}
			data-size={size !== 'md' ? size : undefined}
			disabled={disabled}
			readOnly={readOnly}
			options={options}
			value={value ?? ''}
			onChange={onChange}
			customRenderOption={renderSwatch}
		/>
	);
}
