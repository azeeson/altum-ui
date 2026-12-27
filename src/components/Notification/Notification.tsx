import type {
	NotificationItem,
	NotificationProviderProps,
	NotificationViewportProps,
	NotificationProps,
} from './Notification.types';
export type {
	NotificationAction,
	NotificationItem,
	NotificationPosition,
	NotificationViewportProps,
	NotificationProps,
} from './Notification.types';

import {
	useEffect,
	useSyncExternalStore,
	type AnimationEvent,
	type MouseEvent,
	type ReactNode,
} from 'react';
import {Button} from '../Button/Button';
import {CloseControl} from '../internal/CloseControl/CloseControl';
import {StatusCard} from '../internal/StatusCard/StatusCard';
import styles from './Notification.module.css';
import {cn} from '../../core/utils/cn';
import {uEvMerge} from '../../core/utils/bundle';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {hidePopover, showPopover} from '../../core/utils/popover';
import {useDocumentKeyDown} from '../../hooks/useDocumentKeyDown';
import {formatKeyboardShortcut} from '../../core/utils/keyboardShortcut';
import {matchesKeyboardShortcut} from '../../core/utils/keyboardShortcut';
import type {ToastStore} from './toast.utils';

const EMPTY_TOASTS: NotificationItem[] = [];

const subscribeNothing = (): (() => void) => () => {};

const getEmptyToasts = (): NotificationItem[] => EMPTY_TOASTS;

const NOTIFICATION_LEAVE = 'altum-notification-leave';

const closeCard = (card: HTMLElement): void => {
	if (card.hasAttribute('data-closing')) return;
	card.setAttribute('data-closing', '');
};

/** Top-layer контейнер тостов: `popover="manual"`. */
function NotificationViewport({
	children,
	stacked = true,
	position = 'top-right',
	className,
	rootRef,
	...rest
}: NotificationViewportProps) {
	const [localRef, composedRootRef] = useJoinedRef(rootRef);
	const hasChildren = Array.isArray(children) ? children.length > 0 : Boolean(children);

	useEffect(() => {
		const node = localRef.current;
		if (!node) return;
		if (hasChildren) showPopover(node);
		else hidePopover(node);
	}, [hasChildren, localRef]);

	return (
		<div
			ref={composedRootRef}
			popover='manual'
			className={cn(styles.notificationsContainer, className)}
			data-position={position}
			{...rest}
		>
			<div className={cn(styles.stack, stacked && styles.stackCollapsed)}>
				{children}
			</div>
		</div>
	);
}

/**
 * Тост / баннер: `title`, `description`, `actions`. Императивно — `notify()` + `NotificationProvider`.
 *
 * @component
 * @example
 * <NotificationProvider>
 *   <Button onClick={() => notify({title: 'Сохранено', variant: 'success'})}>Тост</Button>
 * </NotificationProvider>
 */
function NotificationCard({
	variant = 'info',
	tone,
	duration: durationProp,
	progress = true,
	pauseOnHover = true,
	onClose,
	title,
	description,
	actions,
	className,
	style,
	rootRef,
	onAnimationEnd,
	onClick,
	...rest
}: NotificationProps) {
	const resolvedTone = tone ?? (variant === 'error' ? 'danger' : variant);
	const statusVariant = resolvedTone === 'danger' ? 'error' : resolvedTone;
	const duration = durationProp ?? (actions?.length || resolvedTone === 'danger' ? 0 : 10000);
	const alive = duration > 0;
	const showTimer = Boolean(progress && alive);

	const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
		onAnimationEnd?.(event);
		const node = event.currentTarget;
		if (event.target !== node) return;
		if (event.animationName !== NOTIFICATION_LEAVE) return;
		if (node.hasAttribute('data-dismissed')) return;
		node.setAttribute('data-dismissed', '');
		onClose?.(node.getAttribute('data-toast-id') ?? undefined);
	};

	const handleClick = (event: MouseEvent<HTMLDivElement>) => {
		const target = event.target as HTMLElement;
		if (target.closest('[data-notification-close]')) {
			closeCard(event.currentTarget);
			return;
		}
		const button = target.closest<HTMLElement>('[data-action-index]');
		if (!button || !event.currentTarget.contains(button)) return;
		const index = Number(button.getAttribute('data-action-index'));
		const action = actions?.[index];
		if (!action) return;
		action.onClick();
		closeCard(event.currentTarget);
	};

	const actionControls = actions?.length ? (
		<>
			{actions.map((action, index) => (
				<Button
					key={`${action.label}-${index}`}
					tone={action.variant === 'secondary' ? 'neutral' : 'brand'}
					appearance={action.variant === 'secondary' ? 'outline' : 'solid'}
					size='sm'
					data-action-index={index}
					data-action-shortcut={action.shortcut || undefined}
				>
					{action.label}
					{(action.shortcutLabel ?? action.shortcut) && (
						<span className={styles.actionShortcut}>
							{action.shortcutLabel ?? formatKeyboardShortcut(action.shortcut!)}
						</span>
					)}
				</Button>
			))}
		</>
	) : undefined;

	return (
		<StatusCard
			{...rest}
			rootRef={rootRef}
			variant={statusVariant}
			title={title}
			description={description}
			actions={actionControls}
			className={cn(styles.notification, className)}
			style={alive ? {
				['--altum-toast-life' as string]: `${duration}ms`,
				...style,
			} : style}
			data-life={alive ? '' : undefined}
			data-pause={pauseOnHover ? '' : undefined}
			role={resolvedTone === 'danger' ? 'alert' : 'status'}
			aria-live={resolvedTone === 'danger' ? undefined : resolvedTone === 'warning' ? 'assertive' : 'polite'}
			data-tone={resolvedTone}
			onAnimationEnd={handleAnimationEnd}
			onClick={uEvMerge(onClick, handleClick)}
			dismiss={(
				<div className={styles.dismiss}>
					{showTimer ? (
						<svg
							viewBox='0 0 28 28'
							className={styles.timer}
							aria-hidden
						>
							<circle
								cx='14'
								cy='14'
								r='11'
								className={styles.timerTrack}
							/>
							<circle
								cx='14'
								cy='14'
								r='11'
								pathLength={100}
								className={styles.timerBar}
							/>
						</svg>
					) : null}
					<CloseControl
						className={cn(styles.close, showTimer && styles.closePending)}
						data-notification-close=''
					/>
				</div>
			)}
		/>
	);
}

type NotificationComponent = typeof NotificationCard & {
	Provider: (props: NotificationProviderProps) => ReactNode;
	Viewport: typeof NotificationViewport;
};

export const Notification = Object.assign(NotificationCard, {
	Viewport: NotificationViewport,
}) as NotificationComponent;

interface NotificationContainerProps extends Omit<NotificationViewportProps, 'children'> {
	notifications?: NotificationItem[];
	store?: ToastStore;
	/** Сколько «рёбер» видно в свёрнутой стопке. @default 3 */
	stackDepth?: number;
	/** Срез стора. Для переданного `notifications` не применяется. @default 5 */
	maxVisible?: number;
	onClose?: (id: string) => void;
}

export function NotificationContainer({
	notifications,
	store,
	onClose,
	maxVisible = 5,
	stackDepth = 3,
	rootRef: rootRefProp,
	...viewportProps
}: NotificationContainerProps) {
	const [viewportRef, setViewportRef] = useJoinedRef(rootRefProp);
	const live = useSyncExternalStore(
		store ? store.subscribe : subscribeNothing,
		store ? store.getItems : getEmptyToasts,
		store ? store.getItems : getEmptyToasts,
	);
	const shown = notifications ?? live.slice(-Math.max(1, maxVisible));
	const ordered = shown.slice().reverse();
	const visibleDepth = Math.max(1, stackDepth);
	const hasShortcuts = ordered.some((item) => (
		item.actions?.some((action) => action.shortcut)
	));

	const closeItem = (id?: string) => {
		if (!id) return;
		if (notifications) onClose?.(id);
		else store?.dismiss(id);
	};

	useDocumentKeyDown((event) => {
		if (event.defaultPrevented) return;
		const root = viewportRef.current;
		if (!root) return;
		const collapsedStack = root.querySelector(
			`.${styles.stackCollapsed}:not(:hover):not(:focus-within)`,
		);
		const buttons = root.querySelectorAll<HTMLElement>('[data-action-shortcut]');
		for (const button of buttons) {
			if (collapsedStack && button.closest('[data-stack-item-hidden]')) continue;
			const shortcut = button.getAttribute('data-action-shortcut');
			if (!shortcut || !matchesKeyboardShortcut(event, shortcut)) continue;
			event.preventDefault();
			button.click();
			return;
		}
	}, {enabled: hasShortcuts});

	return (
		<NotificationViewport
			{...viewportProps}
			rootRef={setViewportRef}
		>
			{ordered.map((item, index) => (
				<div
					key={item.id}
					className={cn(
						styles.stackItem,
						index >= visibleDepth && styles.stackItemHidden,
					)}
					data-stack-item-hidden={index >= visibleDepth ? '' : undefined}
					style={{['--altum-stack-i' as string]: String(index)}}
				>
					<Notification
						data-toast-id={item.id}
						variant={item.variant}
						tone={item.tone}
						duration={item.duration}
						progress={item.progress}
						pauseOnHover={item.pauseOnHover}
						onClose={closeItem}
						title={item.title}
						description={item.description}
						actions={item.actions}
					/>
				</div>
			))}
		</NotificationViewport>
	);
}
