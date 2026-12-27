import type {
	OverflowDisplay,
	OverflowItemDomProps,
	OverflowItemProps,
	OverflowProps,
} from './Overflow.types';
export type {
	OverflowProps,
	OverflowItemProps,
	OverflowDisplay,
	OverflowFit,
} from './Overflow.types';

import {
	useCallback,
	useMemo,
	useRef,
	useState,
	type HTMLAttributes,
	type ReactNode,
} from 'react';
import type {ActionListItem} from '../ActionList/ActionList.types';
import {ActionList} from '../ActionList/ActionList';
import {ActionSheetTrigger} from '../ActionSheetTrigger/ActionSheetTrigger';
import {Button} from '../Button/Button';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Dropdown, type DropdownAlign} from '../Dropdown/Dropdown';
import {IconDots3} from '../../icons/icons/IconDots3';
import {useLocale} from '../../locales/localeContext';
import {overflowRu as ru_overflow} from '../../locales/domains/actions';
import type {ControlSize} from '../../types';
import {cn} from '../../core/utils/cn';
import {useFitCount} from '../../hooks/useFitCount';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import styles from './Overflow.module.css';

const localeFallback = {
	overflow: ru_overflow,
};

type ParsedItem = {
	id: string;
	icon?: ReactNode;
	label: ReactNode;
	textValue?: string;
	disabled?: boolean;
	onSelect?: () => void;
	className?: string;
	dom: OverflowItemDomProps;
};

type MoreProps = {
	size: ControlSize;
	align?: DropdownAlign;
	popupRole?: 'dialog';
	mobileTitle?: ReactNode;
	ariaLabel: string;
	panelClassName?: string;
	triggerClassName?: string;
	onOpenChange?: (open: boolean) => void;
	children: ReactNode;
};

type ActionsProps = Omit<OverflowProps, 'children' | 'items'> & {items: ParsedItem[]};
type MeasureProps = Omit<OverflowProps, 'children' | 'items'> & {items: ReactNode[]};

function parseItems(items: OverflowItemProps[]): ParsedItem[] {
	return items.map((item, index) => {
		const {
			id,
			icon,
			label,
			textValue,
			disabled,
			onSelect,
			className,
			...dom
		} = item;
		return {
			id: id ?? `action-${index}`,
			icon,
			label,
			textValue,
			disabled,
			onSelect,
			className,
			dom,
		};
	});
}

function labelText(item: ParsedItem): string {
	if (typeof item.textValue === 'string' && item.textValue.length > 0) return item.textValue;
	if (typeof item.label === 'string' || typeof item.label === 'number') return String(item.label);
	return item.id;
}

function More({
	size,
	align = 'end',
	popupRole,
	mobileTitle,
	ariaLabel,
	panelClassName,
	triggerClassName,
	onOpenChange,
	children,
}: MoreProps) {
	return (
		<Dropdown
			align={align}
			popupRole={popupRole}
			widthMode='content'
			mobileTitle={mobileTitle}
			panelClassName={panelClassName}
			onOpenChange={onOpenChange}
			trigger={(props, ref) => (
				<ButtonIcon
					{...props}
					rootRef={ref}
					size={size}
					tone='neutral'
					appearance='ghost'
					icon={<IconDots3 />}
					aria-label={ariaLabel}
					data-overflow-trigger=''
					className={cn(triggerClassName, props.className)}
				/>
			)}
		>
			{children}
		</Dropdown>
	);
}

function VisibleAction({
	item,
	display,
	size,
	measured = false,
}: {
	item: ParsedItem;
	display: OverflowDisplay;
	size: ControlSize;
	measured?: boolean;
}) {
	const text = labelText(item);
	const shared = {
		...item.dom,
		type: 'button' as const,
		variant: 'ghost' as const,
		size,
		id: item.id,
		disabled: item.disabled,
		className: cn(styles.item, item.className),
		onClick: item.onSelect,
		...(measured ? {'data-ov': '' as const} : {}),
	};

	if (display === 'icon' && item.icon != null) {
		return (
			<ButtonIcon
				{...shared}
				icon={item.icon}
				aria-label={item.dom['aria-label'] ?? text}
			/>
		);
	}

	return (
		<Button
			{...shared}
			prefix={item.icon}
		>
			{item.label}
		</Button>
	);
}

function styleMeasureKey(style: ParsedItem['dom']['style']): string {
	return style
		? JSON.stringify(Object.entries(style).sort(([a], [b]) => a.localeCompare(b)))
		: '';
}

/**
 * Ключ кэша ширин: состав пунктов, подпись, иконка, класс, inline style, `size` и `display`.
 * Смена ключа временно возвращает все пункты для нового замера.
 */
function actionMeasureKey(
	items: ParsedItem[],
	size: ControlSize,
	display: OverflowDisplay,
): string {
	const body = items.map((item) => (
		`${item.id}\u001f${labelText(item)}\u001f${item.icon == null ? '0' : '1'}\u001f${item.className ?? ''}\u001f${styleMeasureKey(item.dom.style)}`
	)).join('\0');
	return `${body}|${size}|${display}`;
}

function Actions({
	items,
	visibleCount,
	display = 'icon-label',
	showOverflowTrigger,
	size = 'sm',
	mobileTitle,
	className,
	style,
	'aria-label': ariaLabel,
	gap: _gap,
	fit,
	maxVisible,
	align: _align,
	moreLabel: _moreLabel,
	longPress = false,
	longPressMs: _longPressMs,
	moveThreshold: _moveThreshold,
	rootRef,
	...rest
}: ActionsProps) {
	const {t} = useLocale(localeFallback);
	const [actionsRef, setRoot] = useJoinedRef(rootRef);
	const widthsRef = useRef<number[]>([]);
	const explicitLimit = visibleCount !== undefined && Number.isFinite(visibleCount)
		? Math.max(0, Math.floor(visibleCount))
		: undefined;
	const cap = maxVisible !== undefined && Number.isFinite(maxVisible)
		? Math.max(0, Math.floor(maxVisible))
		: undefined;
	/** `fit="container"` без фиксированного `visibleCount`: замер через `useFitCount`. */
	const measure = fit === 'container' && explicitLimit === undefined;
	const count = items.length;
	const measureKey = actionMeasureKey(items, size, display);
	const measured = useFitCount({
		enabled: measure,
		key: measureKey,
		count,
		rootRef: actionsRef,
		measure: () => {
			const root = actionsRef.current;
			if (!root) return null;
			const nodes = Array.from(root.querySelectorAll<HTMLElement>(':scope > [data-ov]'));
			if (nodes.length === count) widthsRef.current = nodes.map((node) => node.offsetWidth);
			const available = fit === 'container'
				? root.clientWidth
				: (root.parentElement?.clientWidth ?? root.clientWidth);
			if (available <= 0 || widthsRef.current.length !== count) return null;
			const css = getComputedStyle(root);
			const tail = Number.parseFloat(css.getPropertyValue(`--altum-control-height-${size}`));
			const columnGap = Number.parseFloat(css.columnGap);
			return {
				available,
				widths: widthsRef.current,
				gap: Number.isFinite(columnGap) ? columnGap : 0,
				tailWidth: Number.isFinite(tail) ? tail : 0,
			};
		},
		observeSelector: '[data-ov]',
		resetOnItemResize: measure,
		maxVisible: cap,
	});
	const limit = measure
		? measured ?? count
		: explicitLimit ?? cap ?? count;
	const overflowItems = items.slice(limit);
	const label = ariaLabel ?? t('overflow.ariaLabel');
	const handleMenuOpenChange = useCallback((open: boolean) => {
		actionsRef.current
			?.closest<HTMLElement>('[data-action-sheet-trigger]')
			?.toggleAttribute('data-overflow-open', open);
	}, [actionsRef]);

	return (
		<div
			ref={setRoot}
			className={cn(styles.root, className)}
			style={style}
			{...rest}
			role='toolbar'
			aria-label={label}
			data-mode='actions'
			data-size={size !== 'sm' ? size : undefined}
			data-fit={measure ? 'container' : undefined}
		>
			{items.slice(0, limit).map((item) => (
				<VisibleAction
					key={item.id}
					item={item}
					display={display}
					size={size}
					measured={measure}
				/>
			))}
			{overflowItems.length > 0 && (longPress || showOverflowTrigger !== false) && (
				<More
					size={size}
					onOpenChange={handleMenuOpenChange}
					mobileTitle={mobileTitle ?? t('overflow.title')}
					ariaLabel={t('overflow.more')}
					triggerClassName={styles.more}
				>
					<ActionList
						aria-label={label}
						items={overflowItems.map((item): ActionListItem => ({
							id: item.id,
							groupId: 'overflow',
							label: item.label,
							textValue: labelText(item),
							icon: item.icon,
							disabled: item.disabled,
							onSelect: item.onSelect,
							buttonProps: item.dom,
						}))}
						groups={[
							{
								id: 'overflow',
								label: t('overflow.title'),
							},
						]}
					/>
				</More>
			)}
		</div>
	);
}

function childMeasureKey(item: ReactNode, index: number): string {
	if (item == null || typeof item === 'boolean') return `${index}:`;
	if (typeof item === 'string' || typeof item === 'number') return `${index}:${item}`;
	if (typeof item === 'object' && 'key' in item) {
		const key = (item as {key?: unknown}).key;
		if (key != null) return `${index}:${String(key)}`;
	}
	return `${index}:`;
}

/**
 * Variable-width children (Chip, …): замер через `useFitCount`.
 * `fit="container"` root is a size container (`container-type: inline-size`);
 * available width ≡ `100cqw` via `root.clientWidth`.
 */
function Measure({
	items,
	gap = 'md',
	size = 'md',
	fit = 'content',
	maxVisible,
	align = 'end',
	moreLabel,
	mobileTitle,
	className,
	style,
	'aria-label': ariaLabel,
	visibleCount: _visibleCount,
	display: _display,
	showOverflowTrigger,
	longPress = false,
	longPressMs: _longPressMs,
	moveThreshold: _moveThreshold,
	rootRef,
	...rest
}: MeasureProps) {
	const {t} = useLocale(localeFallback);
	const [localRootRef, setRoot] = useJoinedRef(rootRef);
	const count = items.length;
	const showMore = longPress || showOverflowTrigger !== false;
	const menuSession = useMemo(() => (showMore ? {} : null), [showMore]);
	const [openMenuSession, setOpenMenuSession] = useState<object | null>(null);
	const tailInMenu = menuSession !== null && openMenuSession === menuSession;
	const childKey = items.map(childMeasureKey).join('\u0000');
	const key = `${childKey}|${gap}|${size}|${fit}|${maxVisible ?? ''}`;
	const measured = useFitCount({
		enabled: !tailInMenu,
		key,
		count,
		rootRef: localRootRef,
		measure: () => {
			const root = localRootRef.current;
			if (!root) return null;
			const nodes = Array.from(root.querySelectorAll<HTMLElement>(
				':scope > [data-ov], :scope > [data-ov-host] > [data-ov]',
			));
			const available = fit === 'container'
				? root.clientWidth
				: (root.parentElement?.clientWidth ?? root.clientWidth);
			if (available <= 0 || nodes.length !== count) return null;
			const css = getComputedStyle(root);
			const tail = Number.parseFloat(css.getPropertyValue(`--altum-control-height-${size}`));
			const columnGap = Number.parseFloat(css.columnGap);
			return {
				available,
				widths: nodes.map((node) => node.offsetWidth),
				gap: Number.isFinite(columnGap) ? columnGap : 0,
				tailWidth: Number.isFinite(tail) ? tail : 0,
			};
		},
		observeSelector: '[data-ov]',
		maxVisible,
	});
	const shown = measured ?? count;
	const isContainer = fit === 'container';
	const handleMenuOpenChange = useCallback((open: boolean) => {
		setOpenMenuSession(open ? menuSession : null);
		localRootRef.current
			?.closest<HTMLElement>('[data-action-sheet-trigger]')
			?.toggleAttribute('data-overflow-open', open);
	}, [localRootRef, menuSession]);

	return (
		<div
			ref={setRoot}
			className={cn(styles.root, className)}
			style={style}
			{...rest}
			role='group'
			aria-label={ariaLabel ?? t('overflow.groupAriaLabel')}
			data-fit={fit}
			data-gap={gap !== 'md' ? gap : undefined}
			data-size={size !== 'md' ? size : undefined}
		>
			{items.slice(0, shown).map((item, index) => (
				<div
					key={`overflow-item-${index}`}
					data-ov=''
					className={styles.item}
				>
					{item}
				</div>
			))}
			{!tailInMenu && shown < count && (
				<div
					className={styles.measurement}
					data-ov-host=''
					aria-hidden='true'
					{...({inert: ''} as HTMLAttributes<HTMLDivElement>)}
				>
					{items.slice(shown).map((item, index) => (
						<div
							key={`overflow-item-${shown + index}`}
							data-ov=''
							data-hidden=''
							className={styles.item}
						>
							{item}
						</div>
					))}
				</div>
			)}
			{(tailInMenu || shown < count) && showMore && (
				<div className={cn(styles.slot, isContainer && styles.moreEnd)}>
					<More
						size={size}
						align={align}
						popupRole='dialog'
						onOpenChange={handleMenuOpenChange}
						mobileTitle={mobileTitle ?? t('overflow.groupTitle')}
						ariaLabel={moreLabel ?? t('overflow.groupMore')}
						panelClassName={styles.menuPanel}
						triggerClassName={isContainer ? styles.bare : undefined}
					>
						<div className={styles.menuStack}>
							{tailInMenu ? items.slice(shown) : null}
						</div>
					</More>
				</div>
			)}
		</div>
	);
}

/**
 * Overflow: лишние пункты уходят за ⋯.
 *
 * - `items` — панель действий (`visibleCount`, `display`);
 *   `fit="container"` без `visibleCount` — сколько действий влезает (`useFitCount`);
 * - `children` без `items` — произвольное содержимое, измеряемое по ширине
 *   (`fit`, `maxVisible`, `gap`);
 * - `longPress` — long-press по хосту открывает меню; при `items` `children` —
 *   контент строки, без `items` — измеряемое содержимое.
 *
 * @component
 * @example
 * <Overflow
 *   visibleCount={2}
 *   items={[
 *     {
 *       label: 'Изменить',
 *       onSelect: …,
 *     },
 *     {
 *       label: 'Удалить',
 *       onSelect: …,
 *     },
 *   ]}
 * />
 * @example
 * <Overflow
 *   fit='container'
 *   items={[
 *     {
 *       icon: <IconPencil />,
 *       label: 'Edit',
 *       onSelect: …,
 *     },
 *     {
 *       icon: <IconTrash />,
 *       label: 'Delete',
 *       onSelect: …,
 *     },
 *   ]}
 * />
 * @example
 * <Overflow
 *   longPress
 *   visibleCount={0}
 *   items={[
 *     {
 *       label: 'Переименовать',
 *       onSelect: …,
 *     },
 *     {
 *       label: 'Удалить',
 *       onSelect: …,
 *     },
 *   ]}
 * >
 *   <Item title='Отчёт за июль' />
 * </Overflow>
 */
export function Overflow(props: OverflowProps) {
	const {
		longPress = false,
		longPressMs,
		moveThreshold,
		showOverflowTrigger,
		items,
		children,
		className,
		rootRef,
		...rest
	} = props;
	const actions = items !== undefined;
	const inner = actions ? (
		<Actions
			{...rest}
			rootRef={longPress ? undefined : rootRef}
			items={parseItems(items)}
			showOverflowTrigger={showOverflowTrigger}
			longPress={longPress}
			className={longPress ? undefined : className}
		/>
	) : (
		<Measure
			{...rest}
			rootRef={longPress ? undefined : rootRef}
			items={Array.isArray(children) ? children : children != null ? [children] : []}
			showOverflowTrigger={showOverflowTrigger}
			longPress={longPress}
			className={longPress ? undefined : className}
		/>
	);

	if (!longPress) return inner;

	return (
		<ActionSheetTrigger
			rootRef={rootRef}
			className={className}
			showOverflowTrigger={showOverflowTrigger ?? false}
			longPressMs={longPressMs}
			moveThreshold={moveThreshold}
		>
			{actions ? children : null}
			{inner}
		</ActionSheetTrigger>
	);
}
