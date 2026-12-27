import {cn} from '../../../core/utils/cn';
import styles from './CheckMark.module.css';

export interface CheckMarkProps {
	/** `check` — галочка, `dash` — indeterminate. */
	variant?: 'check' | 'dash';
	className?: string;
}

/** Единая SVG-галочка toggle-контролов (вместо border-rotate хака). */
export function CheckMark({variant = 'check', className}: CheckMarkProps) {
	const dash = variant === 'dash';
	return (
		<svg
			className={cn(styles.mark, className)}
			data-variant={variant}
			viewBox={dash ? '0 0 12 2' : '0 0 12 10'}
			preserveAspectRatio='xMidYMid meet'
			aria-hidden
			focusable='false'
		>
			<path
				d={dash ? 'M1 1h10' : 'M1.5 5.25 4.5 8.25 10.5 2.25'}
				fill='none'
				stroke='currentColor'
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</svg>
	);
}
