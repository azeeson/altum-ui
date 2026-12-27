import type {AlertProps} from './Alert.types';
export type {
	AlertTone,
	AlertLayout,
	AlertProps,
} from './Alert.types';

import {CloseControl} from '../internal/CloseControl/CloseControl';
import {StatusCard} from '../internal/StatusCard/StatusCard';
import gridSpan from '../../styles/gridSpan.module.css';
import styles from './Alert.module.css';
import {cn} from '../../core/utils/cn';

type StatusVariant = 'neutral' | 'info' | 'success' | 'warning' | 'error';

function statusVariantOf(tone: NonNullable<AlertProps['tone']>): StatusVariant {
	if (tone === 'danger') return 'error';
	if (tone === 'brand') return 'info';
	return tone;
}

/**
 * Inline status-блок: tone задаёт цвет и семантику.
 *
 * @component
 * @example
 * <Alert tone="warning" title="Внимание" onClose={() => {}}>
 *   Проверьте данные.
 * </Alert>
 */
export function Alert({
	tone = 'info',
	size = 'md',
	layout = 'block',
	colSpan,
	className,
	role,
	title,
	description,
	icon,
	actions,
	onClose,
	closeLabel: closeLabelProp,
	children,
	rootRef,
	...rest
}: AlertProps) {
	const statusVariant = statusVariantOf(tone);

	return (
		<StatusCard
			{...rest}
			rootRef={rootRef}
			variant={statusVariant}
			title={title}
			titleAs='div'
			description={description ?? children}
			icon={icon}
			actions={actions}
			className={cn(styles.alert, gridSpan.span, className)}
			role={role ?? (tone === 'danger' ? 'alert' : 'status')}
			data-tone={tone}
			data-size={size !== 'md' ? size : undefined}
			data-layout={layout === 'inline' ? 'inline' : undefined}
			data-col-span={colSpan && colSpan !== 1 ? colSpan : undefined}
			dismiss={onClose != null ? (
				<CloseControl
					className={styles.dismiss}
					aria-label={closeLabelProp}
					onClick={onClose}
				/>
			) : undefined}
		/>
	);
}
