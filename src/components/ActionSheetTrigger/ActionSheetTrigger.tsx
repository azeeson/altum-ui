import type {ActionSheetTriggerProps} from './ActionSheetTrigger.types';
export type {ActionSheetTriggerProps} from './ActionSheetTrigger.types';
import {
	useCallback,
	useMemo,
	useRef,
	type AnimationEvent,
} from 'react';
import {uRef} from '../../core/utils/bundle';
import {useLongPress} from '../../hooks/useLongPress';
import {useLocale} from '../../locales/localeContext';
import {ruSlice as ru_overflow} from '../../locales/slices/overflow.ru';
import {cn} from '../../core/utils/cn';
import {popoverFromInvoker, showPopover} from '../../core/utils/popover';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Menu} from '../Menu/Menu';
import {IconDots3} from '../../icons/icons/IconDots3';
import styles from './ActionSheetTrigger.module.css';

const localeFallback = {
	overflow: ru_overflow,
};

/**
 * Long-press host: pulse → `showPopover` после задержки.
 * С `items` — семантическая обёртка `Menu` (Dropdown→Popover); без — совместимость с `Overflow`.
 *
 * @component
 * @example
 * <ActionSheetTrigger items={items} onAction={…}>
 *   <Item title="Задача" />
 * </ActionSheetTrigger>
 * @example
 * <ActionSheetTrigger>
 *   <Item title="Задача" />
 *   <Overflow visibleCount={0}>…</Overflow>
 * </ActionSheetTrigger>
 */
export function ActionSheetTrigger({
	children,
	items,
	groups,
	onAction,
	onOpenChange,
	mobileTitle,
	showOverflowTrigger = false,
	longPressMs = 500,
	moveThreshold = 8,
	disabled = false,
	className,
	rootRef,
	'aria-label': ariaLabel,
	onPointerDown,
	onPointerMove,
	onPointerUp,
	onPointerCancel,
	onContextMenu,
	onClick,
	onAnimationEnd,
	...rest
}: ActionSheetTriggerProps) {
	const {t} = useLocale(localeFallback);
	const hostRef = useRef<HTMLDivElement | null>(null);
	const composedRootRef = useMemo(() => uRef(hostRef, rootRef), [rootRef]);

	const handleLongPress = useCallback(() => {
		const host = hostRef.current;
		if (!host || disabled) return;
		host.classList.remove(styles.pulse);
		void host.offsetWidth;
		host.classList.add(styles.pulse);
		const trigger = host.querySelector<HTMLElement>('[data-overflow-trigger]');
		const panel = popoverFromInvoker(trigger);
		if (panel) showPopover(panel);
		else trigger?.click();
	}, [disabled]);

	const {
		onPointerDown: handlePointerDown,
		onPointerUp: handlePointerUp,
		onPointerCancel: handlePointerCancel,
		onContextMenu: handleContextMenu,
		onClick: handleClick,
	} = useLongPress(handleLongPress, {
		delay: longPressMs,
		disabled,
		moveThreshold,
		ignoreSelector: '[data-overflow-trigger]',
		onPointerDown,
		onPointerUp,
		onPointerCancel,
		onContextMenu,
		onClick,
	});

	const handleAnimationEnd = useCallback((event: AnimationEvent<HTMLDivElement>) => {
		onAnimationEnd?.(event);
		if (!event.defaultPrevented && event.target === event.currentTarget) {
			event.currentTarget.classList.remove(styles.pulse);
		}
	}, [onAnimationEnd]);

	const handleMenuOpenChange = useCallback((open: boolean) => {
		hostRef.current?.toggleAttribute('data-overflow-open', open);
		onOpenChange?.(open);
	}, [onOpenChange]);

	return (
		<div
			{...rest}
			ref={composedRootRef}
			className={cn(styles.host, className)}
			data-action-sheet-trigger=''
			data-show-overflow-trigger={showOverflowTrigger ? '' : undefined}
			data-disabled={disabled ? '' : undefined}
			aria-label={items ? undefined : ariaLabel}
			onPointerDown={handlePointerDown}
			onPointerMove={onPointerMove}
			onPointerUp={handlePointerUp}
			onPointerCancel={handlePointerCancel}
			onContextMenu={handleContextMenu}
			onClick={handleClick}
			onAnimationEnd={handleAnimationEnd}
		>
			{children}
			{items ? (
				<Menu
					className={styles.menu}
					align='end'
					widthMode='content'
					mobileTitle={mobileTitle}
					aria-label={ariaLabel}
					items={items}
					groups={groups}
					onAction={onAction}
					onOpenChange={handleMenuOpenChange}
					trigger={(
						<ButtonIcon
							variant='ghost'
							icon={<IconDots3 />}
							aria-label={t('overflow.more')}
							data-overflow-trigger=''
						/>
					)}
				/>
			) : null}
		</div>
	);
}
