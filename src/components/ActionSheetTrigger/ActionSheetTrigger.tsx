import type {ActionSheetTriggerProps} from './ActionSheetTrigger.types';
export type {ActionSheetTriggerProps} from './ActionSheetTrigger.types';
import {useEffect, useRef, type AnimationEvent} from 'react';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {attachLongPress, type LongPressOptions} from '../../core/utils/longPress';
import {useLocale} from '../../locales/localeContext';
import {overflowRu as ru_overflow} from '../../locales/domains/actions';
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
 * <Overflow
 *   longPress
 *   visibleCount={0}
 *   items={[
 *     {label: 'Копировать', onSelect: () => {}},
 *     {label: 'Удалить', onSelect: () => {}},
 *   ]}
 * >
 *   <div>Контент строки</div>
 * </Overflow>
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
	const [hostRef, composedRootRef] = useJoinedRef(rootRef);

	const handleLongPress = () => {
		const host = hostRef.current;
		if (!host || disabled) return;
		host.classList.remove(styles.pulse);
		void host.offsetWidth;
		host.classList.add(styles.pulse);
		const trigger = host.querySelector<HTMLElement>('[data-overflow-trigger]');
		const panel = popoverFromInvoker(trigger);
		if (panel) showPopover(panel);
		else trigger?.click();
	};
	const latest = useRef<LongPressOptions>({onLongPress: handleLongPress});
	latest.current = {
		delay: longPressMs,
		disabled,
		moveThreshold,
		ignoreSelector: '[data-overflow-trigger]',
		onLongPress: handleLongPress,
	};
	useEffect(() => {
		const host = hostRef.current;
		return host ? attachLongPress(host, () => latest.current) : undefined;
	}, [hostRef]);

	const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
		onAnimationEnd?.(event);
		if (!event.defaultPrevented && event.target === event.currentTarget) {
			event.currentTarget.classList.remove(styles.pulse);
		}
	};

	const handleMenuOpenChange = (open: boolean) => {
		hostRef.current?.toggleAttribute('data-overflow-open', open);
		onOpenChange?.(open);
	};

	return (
		<div
			{...rest}
			ref={composedRootRef}
			className={cn(styles.host, className)}
			data-action-sheet-trigger=''
			data-show-overflow-trigger={showOverflowTrigger ? '' : undefined}
			data-disabled={disabled ? '' : undefined}
			aria-label={items ? undefined : ariaLabel}
			onPointerDown={onPointerDown}
			onPointerMove={onPointerMove}
			onPointerUp={onPointerUp}
			onPointerCancel={onPointerCancel}
			onContextMenu={onContextMenu}
			onClick={onClick}
			onAnimationEnd={handleAnimationEnd}
		>
			{children}
			{items ? (
				<Menu
					align='end'
					widthMode='content'
					mobileTitle={mobileTitle}
					aria-label={ariaLabel}
					items={items}
					groups={groups}
					onAction={onAction}
					onOpenChange={handleMenuOpenChange}
					trigger={(props, ref) => (
						<ButtonIcon
							{...props}
							rootRef={ref}
							tone='neutral'
							appearance='ghost'
							className={styles.menu}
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
