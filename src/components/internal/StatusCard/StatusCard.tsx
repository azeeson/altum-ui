import type {ComponentPropsWithoutRef, ElementType, ReactNode, Ref} from 'react';
import {IconCheckmark} from '../../../icons/icons/IconCheckmark';
import {IconInformation} from '../../../icons/icons/IconInformation';
import {IconWarning} from '../../../icons/icons/IconWarning';
import {IconWrong} from '../../../icons/icons/IconWrong';
import type {IconProps} from '../../../icons/IconBase';
import mediaItem from '../../../styles/MediaItem.module.css';
import status from '../../../styles/status.module.css';
import {cn} from '../../../core/utils/cn';

export type StatusIconVariant = 'neutral' | 'info' | 'success' | 'warning' | 'error';

const STATUS_ICONS = {
	neutral: IconInformation,
	info: IconInformation,
	success: IconCheckmark,
	warning: IconWarning,
	error: IconWrong,
};

function StatusIcon({
	variant,
	size = 16,
}: {
	variant: StatusIconVariant;
	size?: IconProps['size'];
}) {
	const Icon = STATUS_ICONS[variant];
	return <Icon size={size} />;
}

export interface StatusCardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
	variant: StatusIconVariant;
	title?: ReactNode;
	titleAs?: ElementType;
	description?: ReactNode;
	icon?: ReactNode;
	actions?: ReactNode;
	dismiss?: ReactNode;
	rootRef?: Ref<HTMLDivElement>;
}

export function StatusCard({
	variant,
	title,
	titleAs: Title = 'div',
	description,
	icon,
	actions,
	dismiss,
	className,
	rootRef,
	...rest
}: StatusCardProps) {
	return (
		<div
			{...rest}
			ref={rootRef}
			className={cn(mediaItem.row, mediaItem.wrap, status[variant], className)}
			data-variant={variant}
		>
			{icon !== null && icon !== false ? (
				<div
					className={cn(mediaItem.media, status.statusIcon)}
					data-status-icon=''
					aria-hidden
				>
					{icon ?? <StatusIcon variant={variant} />}
				</div>
			) : null}
			<div className={mediaItem.content} data-status-body=''>
				{title != null && title !== '' ? (
					<Title className={mediaItem.title} data-status-title=''>
						{title}
					</Title>
				) : null}
				{description != null && description !== '' ? (
					<div className={mediaItem.description} data-status-description=''>
						{description}
					</div>
				) : null}
				{actions != null ? (
					<div className={mediaItem.actions} data-status-actions=''>
						{actions}
					</div>
				) : null}
			</div>
			{dismiss}
		</div>
	);
}
