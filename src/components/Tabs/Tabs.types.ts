import type {
	ComponentPropsWithoutRef,
	ReactNode,
	Ref,
} from 'react';

/**
 * Вариант оформления вкладок.
 * `pill` оставлен как совместимый алиас `line`: гайд запрещает коробку-трек вокруг вкладок.
 */
export type TabsVariant = 'line' | 'pill';

/** Ориентация списка вкладок. */
export type TabsOrientation = 'horizontal' | 'vertical';

/** Пункт списка вкладок. */
export interface TabsItem {
	value: string;
	label: ReactNode;
	disabled?: boolean;
	badge?: ReactNode;
	badgeDot?: boolean;
}

/**
 * Общее состояние, когда список и панели стоят в разных ветках.
 * Без `value` и `defaultValue` контекст стартует пустым; вложенный список заполняет его первой доступной вкладкой, как только есть пункты.
 */
export interface TabsRootProps {
	value?: string;
	/** Начальная вкладка. Пустой неконтролируемый контекст список заполняет первой доступной. */
	defaultValue?: string;
	onChangeValue?: (id: string) => void;
	/** База id для триггера и панели. */
	id?: string;
	children: ReactNode;
}

/** Свойства списка `Tabs`. Панели — дети или соседи внутри `Tabs.Root`. */
export interface TabsProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange' | 'defaultValue'> {
	items: TabsItem[];
	/** Вложенные `Tabs.Panel`. */
	children?: ReactNode;
	value?: string;
	defaultValue?: string;
	onChangeValue?: (id: string) => void;
	variant?: TabsVariant;
	orientation?: TabsOrientation;
	/** Узел списка вкладок. */
	rootRef?: Ref<HTMLDivElement>;
}

/** Свойства панели `Tabs.Panel`. */
export interface TabsPanelProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
	children?: ReactNode;
	value: string;
	/** Корень панели. */
	rootRef?: Ref<HTMLDivElement>;
}
