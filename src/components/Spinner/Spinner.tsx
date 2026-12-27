import type {CSSProperties} from 'react';
import type {SpinnerSize, SpinnerProps} from './Spinner.types';
export type {SpinnerVariant, SpinnerSize, SpinnerProps} from './Spinner.types';

import styles from './Spinner.module.css';
import {cn} from '../../core/utils/cn';
import {toCssSize} from '../../core/utils/cssSize';
import {liveStatus} from '../../core/utils/liveStatus';
import {useLocale} from '../../locales/localeContext';
import {spinnerRu as ru_spinner} from '../../locales/domains/feedback';

const localeFallback = {
	spinner: ru_spinner,
};

/**
 * Индикатор загрузки: круг или inline-dots.
 * Без `label` и `aria-label` доступная подпись берётся из локали.
 *
 * @component
 * @example
 * <Spinner size="md" />
 * <Spinner variant="dots" size="sm" />
 */
export const Spinner = ({
	variant = 'spin',
	size,
	label,
	className,
	style,
	rootRef,
	'aria-label': ariaLabel,
	...rest
}: SpinnerProps) => {
	const {t} = useLocale(localeFallback);
	const token: SpinnerSize = size === 'sm' || size === 'lg' ? size : 'md';
	const dots = variant === 'dots';
	const localeAria = label == null && ariaLabel == null
		? t(dots ? 'spinner.typing' : 'spinner.loading')
		: undefined;
	const resolvedAria = typeof label === 'string' ? label : ariaLabel ?? localeAria;
	const numeric = typeof size === 'number' && variant === 'spin';

	return (
		<div
			ref={rootRef}
			{...rest}
			className={cn(styles.root, className)}
			data-variant={variant !== 'spin' ? variant : undefined}
			data-size={token !== 'md' ? token : undefined}
			style={numeric
				? {
					'--altum-spinner-size': toCssSize(size),
					...style,
				} as CSSProperties
				: style}
			{...liveStatus(rest['aria-hidden'], resolvedAria)}
		>
			<span className={styles.mark} aria-hidden />
			{label != null && (
				<span className={styles.label}>
					{label}
				</span>
			)}
		</div>
	);
};
