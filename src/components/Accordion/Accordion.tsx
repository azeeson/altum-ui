import type {
	AccordionProps,
	AccordionItemProps,
} from './Accordion.types';
export type {
	AccordionVariant,
	AccordionProps,
	AccordionItemData,
	AccordionItemProps,
} from './Accordion.types';

import {useId, useLayoutEffect, type ElementType, type MouseEvent} from 'react';
import unstyled from '../../styles/unstyledControl.module.css';
import focusRing from '../../styles/focusRing.module.css';
import styles from './Accordion.module.css';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import {cn} from '../../core/utils/cn';
import {IconChevronDown} from '../../icons/icons/IconChevronDown';
import {attachAccordion} from './Accordion.utils';

/**
 * Вертикальный список нативных `<details>` секций.
 * При `multiple={false}` общий `name` оставляет открытой одну секцию.
 * Плоский `items` и compound `Accordion.Item` можно смешивать.
 *
 * @component
 * @example
 * <Accordion
 *   multiple
 *   defaultOpenIds={['delivery']}
 *   items={[{value: 'delivery', title: 'Доставка', children: 'Бесплатно от 3000 ₽'}]}
 * />
 */
function AccordionRoot({
	children,
	items,
	multiple = false,
	variant = 'flush',
	defaultOpenIds,
	onOpenChange,
	className,
	rootRef,
	...rest
}: AccordionProps) {
	const groupId = `accordion-${useId()}`;
	const [nodeRef, composedRootRef] = useJoinedRef(rootRef);

	useLayoutEffect(() => {
		const root = nodeRef.current;
		if (!root) return;
		return attachAccordion(root, {
			groupId,
			multiple,
			defaultOpenIds,
			onOpenChange,
		});
	});

	return (
		<div
			{...rest}
			ref={composedRootRef}
			data-accordion=''
			data-variant={variant !== 'flush' ? variant : undefined}
			className={cn(styles.accordion, className)}
		>
			{items?.map((item) => (
				<AccordionItem
					key={item.value}
					value={item.value}
					title={item.title}
					headingLevel={item.headingLevel}
					disabled={item.disabled}
					bleed={item.bleed}
				>
					{item.children}
				</AccordionItem>
			))}
			{children}
		</div>
	);
}

/** Секция аккордеона: нативный `<summary>` и содержимое `<details>`. */
function AccordionItem({
	value,
	disabled = false,
	bleed = 'none',
	className,
	title,
	headingLevel = 3,
	children,
	rootRef,
	...rest
}: AccordionItemProps) {
	const Heading = `h${headingLevel}` as ElementType;
	const onSummaryClick = (event: MouseEvent<HTMLElement>) => {
		if (disabled) event.preventDefault();
	};

	return (
		<details
			{...rest}
			ref={rootRef}
			data-accordion-item=''
			data-value={value}
			data-bleed={bleed !== 'none' ? bleed : undefined}
			data-disabled={disabled ? '' : undefined}
			className={cn(styles.item, className)}
		>
			<summary
				className={cn(unstyled.control, focusRing.inset, styles.trigger)}
				aria-disabled={disabled || undefined}
				tabIndex={disabled ? -1 : undefined}
				onClick={onSummaryClick}
			>
				<Heading className={styles.label}>
					{title}
				</Heading>
				<IconChevronDown
					className={styles.icon}
					size='1em'
					aria-hidden
				/>
			</summary>
			<div className={styles.panelInner}>
				{children}
			</div>
		</details>
	);
}

type AccordionComponent = typeof AccordionRoot & {
	Item: typeof AccordionItem;
};

export const Accordion = Object.assign(AccordionRoot, {
	Item: AccordionItem,
}) as AccordionComponent;
