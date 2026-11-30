import {useLayoutEffect, useRef, useState} from 'react';
import styles from './ChartHoverBubble.module.css';
import type {ChartHoverBubbleProps} from './ChartBase.types';

const LEFT_PAD = 8;
const LEFT_PAD_WITH_DOT = 18;
const RIGHT_PAD = 10;
const MIN_WIDTH = 56;

/**
 * SVG-подсказка у точки/столбца.
 */
export function ChartHoverBubble({
	x,
	y,
	canvasWidth,
	label,
	color,
}: ChartHoverBubbleProps) {
	const textRef = useRef<SVGTextElement>(null);
	const [measured, setMeasured] = useState<{
		label: string;
		width: number;
	} | null>(null);

	useLayoutEffect(() => {
		const el = textRef.current;
		if (!el || typeof el.getComputedTextLength !== 'function') return;
		const len = el.getComputedTextLength();
		if (Number.isFinite(len) && len > 0) {
			const nextWidth = Math.ceil(len);
			setMeasured((prev) => (
				prev?.label === label && prev.width === nextWidth
					? prev
					: {
						label,
						width: nextWidth,
					}
			));
		}
	}, [label]);

	const leftPad = color != null ? LEFT_PAD_WITH_DOT : LEFT_PAD;
	const textWidth = measured?.label === label ? measured.width : label.length * 7;
	const bubbleWidth = Math.min(
		Math.max(0, canvasWidth - 16),
		Math.max(MIN_WIDTH, textWidth + leftPad + RIGHT_PAD),
	);
	const boxX = Math.min(
		Math.max(8, x - bubbleWidth / 2),
		canvasWidth - bubbleWidth - 8,
	);
	const boxY = Math.max(4, y - 28);
	return (
		<g pointerEvents='none'>
			<rect
				x={boxX}
				y={boxY}
				width={bubbleWidth}
				height={22}
				rx={4}
				className={styles.bubble}
			/>
			{color != null && (
				<circle
					cx={boxX + 10}
					cy={boxY + 11}
					r={3.5}
					fill={color}
				/>
			)}
			<text
				ref={textRef}
				x={boxX + leftPad}
				y={boxY + 15}
				className={styles.text}
			>
				{label}
			</text>
		</g>
	);
}
