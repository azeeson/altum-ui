import type {TabsPanelProps, TabsProps, TabsRootProps} from './Tabs.types';
export type {
	TabsVariant,
	TabsOrientation,
	TabsItem,
	TabsProps,
	TabsRootProps,
	TabsPanelProps,
} from './Tabs.types';

import {createContext, useContext, useLayoutEffect, useMemo} from 'react';
import styles from './Tabs.module.css';
import {SegmentedControl} from '../SegmentedControl/SegmentedControl';
import {cn} from '../../core/utils/cn';
import {useFallbackId} from '../../core/utils/useFallbackId';
import {useControlledStateWithCallback} from '../../hooks/useControlledState';
import {useRequiredContext} from '../../hooks/useRequiredContext';
import {tabPanelDomId, tabTriggerDomId} from './Tabs.utils';

interface TabsContextValue {
	value: string;
	setValue: (id: string) => void;
	id: string;
	/** `Tabs.Root` получил `value`: пустую строку не подменяют первой доступной вкладкой. */
	controlled?: boolean;
}

const TabsContext = createContext<TabsContextValue | null>(null);

/**
 * Общее состояние вкладок для списка и панелей в разных ветках дерева.
 * Без `value` и `defaultValue` стартует с пустой строки; список заполняет её первой доступной вкладкой, как только есть пункты.
 *
 * @example
 * <Tabs.Root defaultValue="info">
 *   <Tabs items={[{value: 'info', label: 'Инфо'}]} />
 *   <Tabs.Panel value="info"><InfoTab /></Tabs.Panel>
 * </Tabs.Root>
 */
const TabsRoot = ({
	value,
	defaultValue,
	onChangeValue,
	id,
	children,
}: TabsRootProps) => {
	const tabsId = useFallbackId(id);
	const [state, setValue] = useControlledStateWithCallback(
		value,
		defaultValue ?? '',
		onChangeValue,
	);
	const contextValue = useMemo(() => ({
		value: state,
		setValue,
		id: tabsId,
		controlled: value !== undefined,
	}), [
		state,
		setValue,
		tabsId,
		value,
	]);

	return (
		<TabsContext.Provider value={contextValue}>
			{children}
		</TabsContext.Provider>
	);
};

/**
 * Список вкладок. `line` — черта у выбранной; `pill` — совместимый алиас `line`.
 * Панели вкладываются в список или стоят рядом внутри `Tabs.Root`.
 * Без своих `value`, `defaultValue` и `onChange` список берёт состояние родителя и не затеняет его.
 *
 * @component
 * @example
 * <Tabs items={[{value: 'info', label: 'Инфо'}]}>
 *   <Tabs.Panel value="info"><InfoTab /></Tabs.Panel>
 * </Tabs>
 */
const TabsBar = ({
	items,
	value: valueProp,
	defaultValue,
	onChangeValue,
	variant = 'line',
	orientation = 'horizontal',
	className,
	rootRef,
	id: idProp,
	children,
	...rest
}: TabsProps) => {
	const parent = useContext(TabsContext);
	const ownId = useFallbackId(idProp);
	const fallback = items.find((item) => !item.disabled)?.value ?? '';
	const [localValue, setLocalValue] = useControlledStateWithCallback(
		valueProp,
		defaultValue ?? fallback,
		onChangeValue,
	);
	const fromParent = parent != null
		&& valueProp === undefined
		&& defaultValue === undefined
		&& onChangeValue === undefined;
	const source = fromParent ? parent : null;
	const value = source ? source.value : localValue;
	const setValue = source ? source.setValue : setLocalValue;
	const tabsId = source ? source.id : ownId;
	const contextValue = useMemo(() => ({
		value,
		setValue,
		id: tabsId,
	}), [value, setValue, tabsId]);
	const options = items.map((item) => ({
		value: item.value,
		disabled: item.disabled,
		id: tabTriggerDomId(tabsId, item.value),
		controls: tabPanelDomId(tabsId, item.value),
		label: (
			<>
				{item.label}
				{item.badgeDot
					? <span className={styles.tabBadgeDot} aria-hidden />
					: null}
				{!item.badgeDot && item.badge != null
					? (
						<span className={styles.tabBadge}>
							{item.badge}
						</span>
					)
					: null}
			</>
		),
	}));
	// Пустой неконтролируемый контекст родителя заполняется первой доступной вкладкой.
	useLayoutEffect(() => {
		if (!fromParent || parent?.controlled || parent?.value !== '' || fallback === '') return;
		setValue(fallback);
	}, [
		fromParent,
		parent,
		fallback,
		setValue,
	]);

	const list = (
		<div
			{...rest}
			ref={rootRef}
			id={tabsId}
			className={cn(styles.tabs, className)}
			data-value={value}
			data-orientation={orientation !== 'horizontal' ? orientation : undefined}
			data-variant={variant !== 'line' && variant !== 'pill' ? variant : undefined}
		>
			<SegmentedControl
				className={styles.tabsHeader}
				options={options}
				value={value}
				onChangeValue={setValue}
				orientation={orientation}
				variant='secondary'
				width='auto'
				itemRole='tab'
				aria-orientation={orientation}
			/>
		</div>
	);
	const body = (
		<>
			{list}
			{children}
		</>
	);

	if (fromParent) return body;

	return (
		<TabsContext.Provider value={contextValue}>
			{body}
		</TabsContext.Provider>
	);
};

const TabsPanel = ({
	value,
	className,
	children,
	hidden,
	rootRef,
	...rest
}: TabsPanelProps) => {
	const {value: activeValue, id} = useRequiredContext(
		TabsContext,
		'Tabs.Panel должен быть внутри Tabs или Tabs.Root',
	);

	return (
		<div
			ref={rootRef}
			className={cn(styles.tabPanel, className)}
			tabIndex={0}
			{...rest}
			hidden={hidden ?? activeValue !== value}
			role='tabpanel'
			id={tabPanelDomId(id, value)}
			aria-labelledby={tabTriggerDomId(id, value)}
		>
			{children}
		</div>
	);
};

export const Tabs = Object.assign(TabsBar, {
	Root: TabsRoot,
	Panel: TabsPanel,
});
