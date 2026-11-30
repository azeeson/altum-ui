import type {AlertProps, AlertVariant} from './Alert.types';
export type {
	AlertVariant,
	AlertLayout,
	AlertProps,
} from './Alert.types';

import type {ComponentType} from 'react';

import {CloseControl} from '../internal/CloseControl/CloseControl';
import {Title} from '../Title/Title';
import {IconCheckmark} from '../../icons/icons/IconCheckmark';
import {IconInformation} from '../../icons/icons/IconInformation';
import {IconWarning} from '../../icons/icons/IconWarning';
import {IconWrong} from '../../icons/icons/IconWrong';
import type {IconProps} from '../../icons/IconBase';
import mediaItem from '../../styles/MediaItem.module.css';
import styles from './Alert.module.css';
import status from '../../styles/status.module.css';
import {cn} from '../../core/utils/cn';

const VARIANT_ICONS: Record<AlertVariant, ComponentType<IconProps>> = {
	info: IconInformation,
	success: IconCheckmark,
	warning: IconWarning,
	error: IconWrong,
};

/**
 * Inline status-блок: info / success / warning / error.
 *
 * @component
 * @example
 * <Alert variant="warning" title="Внимание" onClose={() => {}}>
 *   Проверьте данные.
 * </Alert>
 */
export function Alert({
	variant = 'info',
	size = 'md',
	layout = 'block',
	className,
	role,
	title,
	icon,
	actions,
	onClose,
	closeLabel: closeLabelProp,
	children,
	rootRef,
	...rest
}: AlertProps) {
	const DefaultIcon = VARIANT_ICONS[variant];

	return (
		<div
			ref={rootRef}
			{...rest}
			className={cn(
				mediaItem.row,
				mediaItem.wrap,
				styles.alert,
				status[variant],
				className,
			)}
			role={role ?? (variant === 'error' ? 'alert' : 'status')}
			data-variant={variant !== 'info' ? variant : undefined}
			data-size={size !== 'md' ? size : undefined}
			data-layout={layout === 'inline' ? 'inline' : undefined}
		>
			{icon !== null && icon !== false && (
				<div
					className={cn(mediaItem.media, styles.icon)}
					aria-hidden
				>
					{icon ?? <DefaultIcon size={16} />}
				</div>
			)}
			<div className={cn(mediaItem.content, styles.body)}>
				{title != null && title !== '' && (
					<Title
						level={4}
						className={cn(mediaItem.title, styles.title)}
					>
						{title}
					</Title>
				)}
				{children != null && children !== '' && (
					<div className={cn(mediaItem.description, styles.content)}>
						{children}
					</div>
				)}
				{actions != null && (
					<div className={cn(mediaItem.actions, styles.actions)}>
						{actions}
					</div>
				)}
			</div>
			{onClose != null && (
				<CloseControl
					className={styles.dismiss}
					aria-label={closeLabelProp}
					onClick={onClose}
				/>
			)}
		</div>
	);
}
