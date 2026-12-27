import type {
	SidebarProps,
	SidebarProviderProps,
	SidebarHeaderProps,
	SidebarTitleProps,
	SidebarContentProps,
	SidebarGroupProps,
	SidebarGroupLabelProps,
	SidebarItemProps,
	SidebarFooterProps,
	SidebarMobileTriggerProps,
} from './Sidebar.types';
export type {
	SidebarProps,
	SidebarProviderProps,
	SidebarHeaderProps,
	SidebarTitleProps,
	SidebarContentProps,
	SidebarGroupProps,
	SidebarGroupLabelProps,
	SidebarItemProps,
	SidebarFooterProps,
	SidebarMobileTriggerProps,
} from './Sidebar.types';

import {
	createContext,
	type MouseEvent,
	type ElementType,
	type RefCallback,
	useContext,
	useId,
	useMemo,
	useState,
} from 'react';
import {createPortal} from 'react-dom';
import {useRequiredContext} from '../../hooks/useRequiredContext';
import {Layout} from '../Layout/Layout';
import {Sheet} from '../Sheet/Sheet';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {Tooltip, type TooltipTriggerProps} from '../Tooltip/Tooltip';
import {Badge} from '../Badge/Badge';
import {IconMenu} from '../../icons/icons/IconMenu';
import {IconSidebar} from '../../icons/icons/IconSidebar';
import {useMediaQuery} from '../../hooks/useMediaQuery';
import {useControlledStateWithCallback} from '../../hooks/useControlledState';
import styles from './Sidebar.module.css';
import unstyled from '../../styles/unstyledControl.module.css';
import {cn} from '../../core/utils/cn';
import {useLocale} from '../../locales/localeContext';
import {uRef} from '../../core/utils/bundle';
import type {TranslateFn} from '../../locales/translate';
import {sidebarRu as ru_sidebar} from '../../locales/domains/navigation';

const localeFallback = {
	sidebar: ru_sidebar,
};

type SidebarStateProps = Omit<SidebarProviderProps, 'children'>;
type SidebarViewProps = Omit<SidebarProps, keyof SidebarStateProps>;

interface SidebarContextValue {
	activeId: string;
	setActiveId: (id: string) => void;
	collapsed: boolean;
	setCollapsed: (value: boolean) => void;
	mobileOpen: boolean;
	setMobileOpen: (value: boolean) => void;
	isMobile: boolean;
	mobileDrawer: boolean;
	mobileBreakpoint: number;
	ariaLabel: string;
	drawerId: string;
	t: TranslateFn;
}

const SidebarContext = createContext<SidebarContextValue | null>(null);
/** Портал для `MobileTrigger`, лежащего внутри `<Sidebar>` на мобильном drawer. */
const OutletContext = createContext<HTMLElement | null>(null);

function useSidebarContext(component: string): SidebarContextValue {
	return useRequiredContext(
		SidebarContext,
		`${component} должен использоваться внутри Sidebar или Sidebar.Provider`,
	);
}

/**
 * Общее состояние сайдбара и внешнего `MobileTrigger`: один store и один `drawerId`.
 * Состояние задаётся ближайшим `Sidebar.Provider`; вложенный `Sidebar` его не перекрывает.
 *
 * @example
 * <Sidebar.Provider defaultValue="overview">
 *   <Sidebar.MobileTrigger />
 *   <Sidebar />
 * </Sidebar.Provider>
 */
const SidebarProvider = ({
	children,
	value,
	defaultValue = '',
	onChangeValue,
	collapsed: collapsedValue,
	defaultCollapsed = false,
	onCollapsedChange,
	mobileDrawer = true,
	mobileOpen: mobileOpenValue,
	onMobileOpenChange,
	mobileBreakpoint = 768,
	'aria-label': ariaLabelValue,
}: SidebarProviderProps) => {
	const {t} = useLocale(localeFallback);
	const drawerId = useId();
	const [activeId, setActiveId] = useControlledStateWithCallback(value, defaultValue, onChangeValue);
	const [collapsed, setCollapsed] = useControlledStateWithCallback(
		collapsedValue,
		defaultCollapsed,
		onCollapsedChange,
	);
	const [mobileOpen, setMobileOpen] = useControlledStateWithCallback(
		mobileOpenValue,
		false,
		onMobileOpenChange,
	);
	const isMobile = useMediaQuery(`(max-width: ${mobileBreakpoint}px)`);
	const ariaLabel = ariaLabelValue ?? t('sidebar.ariaLabel');
	const contextValue = useMemo<SidebarContextValue>(() => ({
		activeId,
		setActiveId,
		collapsed,
		setCollapsed,
		mobileOpen,
		setMobileOpen,
		isMobile,
		mobileDrawer,
		mobileBreakpoint,
		ariaLabel,
		drawerId,
		t,
	}), [
		activeId,
		setActiveId,
		collapsed,
		setCollapsed,
		mobileOpen,
		setMobileOpen,
		isMobile,
		mobileDrawer,
		mobileBreakpoint,
		ariaLabel,
		drawerId,
		t,
	]);

	return (
		<SidebarContext.Provider value={contextValue}>
			{children}
		</SidebarContext.Provider>
	);
};

const SidebarView = ({
	children,
	className,
	rootRef,
	...rest
}: SidebarViewProps) => {
	const {
		t,
		collapsed,
		setCollapsed,
		mobileOpen,
		setMobileOpen,
		isMobile,
		mobileDrawer,
		mobileBreakpoint,
		ariaLabel,
		drawerId,
	} = useSidebarContext('Sidebar');
	const [outlet, setOutlet] = useState<HTMLSpanElement | null>(null);
	const handleCollapse = () => {
		setCollapsed(!collapsed);
	};

	const renderAside = (placement: 'dock' | 'drawer') => (
		<aside
			ref={placement === 'dock' ? rootRef : undefined}
			className={cn(styles.sidebar, className)}
			{...rest}
			data-collapsed={placement === 'dock' && collapsed ? '' : undefined}
			data-placement={placement === 'drawer' ? 'drawer' : undefined}
			data-mobile-drawer={mobileDrawer ? '' : undefined}
			data-default-bp={mobileBreakpoint === 768 ? '' : undefined}
		>
			<Layout>
				{children}
			</Layout>
			<div className={styles.edgeToggle}>
				<Tooltip
					content={collapsed ? t('sidebar.expand') : t('sidebar.collapse')}
					side='right'
					openDelay={150}
				>
					{(props, ref) => (
						<ButtonIcon
							{...props}
							rootRef={ref}
							tone='neutral'
							appearance='outline'
							size='sm'
							data-shape='circle'
							aria-label={collapsed ? t('sidebar.expandSidebar') : t('sidebar.collapseSidebar')}
							aria-expanded={!collapsed}
							icon={<IconSidebar />}
							onClick={handleCollapse}
						/>
					)}
				</Tooltip>
			</div>
		</aside>
	);

	if (mobileDrawer && isMobile) {
		return (
			<>
				<span ref={setOutlet} className={styles.outlet} />
				<OutletContext.Provider value={outlet}>
					<Sheet
						id={drawerId}
						open={mobileOpen}
						onOpenChange={setMobileOpen}
						mode='sidebar'
						direction='start'
						width={280}
						aria-label={ariaLabel}
					>
						{renderAside('drawer')}
					</Sheet>
				</OutletContext.Provider>
			</>
		);
	}

	return renderAside('dock');
};

/**
 * Навигационный сайдбар: collapsed, mobile drawer, `value` / `onChangeValue`.
 * Шапка, меню и футер — `Layout`. Скролл живёт на этой колонке.
 * Кнопка сворачивания — у верхнего края справа; в collapsed центрируется по горизонтали в колонке 64px.
 * На узком экране вместо доковой колонки меню открывается через `Sheet`.
 * Без внешнего `Sidebar.Provider` корень сам поднимает состояние.
 * Состояние задаётся ближайшим `Sidebar.Provider`; вложенный `Sidebar` его не перекрывает.
 * Несколько `Sidebar` делят один store и один `drawerId`.
 *
 * @component
 * @example
 * <Sidebar defaultValue="overview">
 *   <Sidebar.Header><Sidebar.Title>Приложение</Sidebar.Title></Sidebar.Header>
 *   <Sidebar.Content>
 *     <Sidebar.Item value="overview">Обзор</Sidebar.Item>
 *   </Sidebar.Content>
 * </Sidebar>
 */
const SidebarRoot = (props: SidebarProps) => {
	const existing = useContext(SidebarContext);
	const {
		value,
		defaultValue,
		onChangeValue,
		collapsed,
		defaultCollapsed,
		onCollapsedChange,
		mobileDrawer,
		mobileOpen,
		onMobileOpenChange,
		mobileBreakpoint,
		'aria-label': ariaLabel,
		...domProps
	} = props;
	const stateProps: SidebarStateProps = {
		value,
		defaultValue,
		onChangeValue,
		collapsed,
		defaultCollapsed,
		onCollapsedChange,
		mobileDrawer,
		mobileOpen,
		onMobileOpenChange,
		mobileBreakpoint,
		'aria-label': ariaLabel,
	};
	if (existing === null) {
		return (
			<SidebarProvider {...stateProps}>
				<SidebarView {...domProps} />
			</SidebarProvider>
		);
	}
	return <SidebarView {...domProps} />;
};

type SidebarLayoutSectionProps = SidebarHeaderProps & SidebarFooterProps;

const layoutSection = (
	Section: typeof Layout.Header | typeof Layout.Footer,
	baseClass: string,
) => function SidebarLayoutSection({
	className,
	rootRef,
	...rest
}: SidebarLayoutSectionProps) {
	return (
		<Section
			rootRef={rootRef}
			sticky
			className={cn(baseClass, className)}
			{...rest}
		/>
	);
};

const SidebarHeader = layoutSection(Layout.Header, styles.sidebarHeader);

const SidebarTitle = ({
	className,
	rootRef,
	...rest
}: SidebarTitleProps) => {
	return (
		<span
			ref={rootRef}
			className={cn(styles.sidebarTitle, className)}
			{...rest}
		/>
	);
};

const SidebarContent = ({
	className,
	rootRef,
	...rest
}: SidebarContentProps) => {
	const {ariaLabel} = useSidebarContext('Sidebar.Content');
	return (
		<Layout.Content
			rootRef={rootRef}
			as='nav'
			className={cn(styles.sidebarMenu, className)}
			aria-label={ariaLabel}
			{...rest}
		/>
	);
};

const plainSection = (baseClass: string) => function SidebarPlainSection({
	className,
	rootRef,
	...rest
}: SidebarGroupProps | SidebarGroupLabelProps) {
	return (
		<div
			ref={rootRef}
			className={cn(baseClass, className)}
			{...rest}
		/>
	);
};

const SidebarGroup = plainSection(styles.group);
const SidebarGroupLabel = plainSection(styles.groupLabel);

const SidebarItem = ({
	value,
	icon,
	badge,
	badgeDot = false,
	bleed = 'md',
	href,
	as,
	children,
	className,
	disabled = false,
	onClick,
	rootRef,
	...rest
}: SidebarItemProps) => {
	const {
		activeId,
		setActiveId,
		collapsed,
		mobileOpen,
		setMobileOpen,
	} = useSidebarContext('Sidebar.Item');
	const {'aria-label': ariaLabel, ...itemRest} = rest;
	const isActive = activeId === value;
	const Component = (as ?? (href !== undefined ? 'a' : 'button')) as ElementType;
	const isButton = Component === 'button';
	const handleClick = (event: MouseEvent<HTMLElement>) => {
		onClick?.(event);
		if (event.defaultPrevented) return;
		if (disabled) {
			event.preventDefault();
			return;
		}
		setActiveId(value);
		if (mobileOpen) setMobileOpen(false);
	};
	const renderButton = (
		slotProps?: TooltipTriggerProps,
		slotRef?: RefCallback<HTMLElement>,
	) => (
		<Component
			ref={uRef(rootRef, slotRef)}
			type={isButton ? 'button' : undefined}
			className={cn(unstyled.control, styles.menuItem, className)}
			{...itemRest}
			{...slotProps}
			href={href}
			data-bleed={bleed !== 'none' ? bleed : undefined}
			aria-current={isActive ? 'page' : undefined}
			aria-label={collapsed && typeof children === 'string' ? children : ariaLabel}
			aria-disabled={!isButton && disabled ? true : undefined}
			disabled={isButton ? disabled : undefined}
			onClick={handleClick}
		>
			{icon && (
				<span className={styles.menuIcon} aria-hidden>
					{icon}
				</span>
			)}
			<span className={styles.menuLabel}>
				{children}
			</span>
			{(badge != null || badgeDot) && (
				<span className={styles.menuBadge}>
					{badgeDot ? (
						<Badge
							label={badge}
							dot
							size='sm'
							position='standalone'
							tone='neutral'
						/>
					) : (
						<span className={styles.count}>
							{badge}
						</span>
					)}
				</span>
			)}
		</Component>
	);
	return collapsed && typeof children === 'string'
		? (
			<Tooltip
				content={children}
				side='right'
				openDelay={120}
			>
				{(props, ref) => renderButton(props, ref)}
			</Tooltip>
		)
		: renderButton();
};

const SidebarFooter = layoutSection(Layout.Footer, styles.sidebarFooter);

const SidebarMobileTrigger = ({
	label,
	onClick,
	rootRef,
	className,
	...rest
}: SidebarMobileTriggerProps) => {
	const ctx = useSidebarContext('Sidebar.MobileTrigger');
	const outlet = useContext(OutletContext);
	const {setMobileOpen, t} = ctx;
	const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
		onClick?.(event);
		if (!event.defaultPrevented) setMobileOpen(true);
	};
	if (!ctx.mobileDrawer || !ctx.isMobile) return null;

	const button = (
		<ButtonIcon
			rootRef={rootRef}
			tone='neutral'
			appearance='ghost'
			className={className}
			aria-label={label ?? t('sidebar.openMenu')}
			icon={<IconMenu size={20} aria-hidden />}
			{...rest}
			aria-controls={ctx.drawerId}
			aria-expanded={ctx.mobileOpen}
			onClick={handleClick}
		/>
	);
	if (outlet !== null) return createPortal(button, outlet);
	return button;
};

/**
 * Навигационная колонка: `Header` / `Content` / `Item` / `Footer`.
 */
export const Sidebar = Object.assign(SidebarRoot, {
	Provider: SidebarProvider,
	Root: SidebarRoot,
	Header: SidebarHeader,
	Title: SidebarTitle,
	Content: SidebarContent,
	Group: SidebarGroup,
	GroupLabel: SidebarGroupLabel,
	Item: SidebarItem,
	Footer: SidebarFooter,
	MobileTrigger: SidebarMobileTrigger,
});
