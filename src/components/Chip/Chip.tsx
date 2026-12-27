import type {
	ChipProps,
	ChipGroupProps,
} from './Chip.types';
export type {
	ChipTone,
	ChipAppearance,
	ChipMode,
	ChipProps,
	ChipGroupProps,
} from './Chip.types';

import {
	type ElementType,
	type MouseEvent,
	type MouseEventHandler,
	type Ref,
} from 'react';
import {IconCross} from '../../icons/icons/IconCross';
import {IconCheckmark} from '../../icons/icons/IconCheckmark';
import styles from './Chip.module.css';
import unstyled from '../../styles/unstyledControl.module.css';
import focusRing from '../../styles/focusRing.module.css';
import surface from '../../styles/surfaceRecipe.module.css';
import {cn} from '../../core/utils/cn';
import {uEvMerge} from '../../core/utils/bundle';
import {useLocale} from '../../locales/localeContext';
import {chipRu as ru_chip} from '../../locales/domains/data';
import {Flex} from '../Flex';

const localeFallback = {
	chip: ru_chip,
};

const preventDefaultMouseDown = (event: MouseEvent<HTMLElement>) => {
	event.preventDefault();
};

function ChipRemoveButton({
	label,
	onClick,
	disabled,
}: {
	label: string;
	onClick: MouseEventHandler<HTMLButtonElement>;
	disabled: boolean;
}) {
	return (
		<button
			type='button'
			className={cn(unstyled.control, focusRing.outline, styles.removeBtn)}
			data-chip-action='remove'
			aria-label={label}
			disabled={disabled}
			onClick={onClick}
		>
			<IconCross aria-hidden />
		</button>
	);
}

/**
 * Контентная или интерактивная метка с опциональным toggle-состоянием `selected`.
 *
 * @component
 * @example
 * <Chip selected={selected} tone="brand" appearance="soft" onClick={() => toggle('react')}>React</Chip>
 * <Chip tone="success">Готово</Chip>
 */
export const Chip = ({
	tone = 'neutral',
	appearance = 'soft',
	mode = 'chip',
	size = 'md',
	selected,
	children,
	onRemove,
	onClick,
	preventBlur,
	disabled = false,
	icon,
	showCheck = false,
	className,
	removeLabel,
	rootRef,
	value,
	'aria-pressed': ariaPressed,
	onMouseDown,
	...rest
}: ChipProps) => {
	const {t} = useLocale(localeFallback);
	const isRemovable = !!onRemove;
	const isInteractive = (!!onClick || selected !== undefined || ariaPressed !== undefined) && !disabled;
	const splitInteractive = isInteractive && isRemovable;
	const classNames = cn(styles.chip, surface.surface, focusRing.outerDouble, className);
	const ariaPressedValue = ariaPressed ?? selected;
	const isSelected = ariaPressedValue === true || ariaPressedValue === 'true';
	const leadingIcon = isSelected && showCheck ? <IconCheckmark size={12} /> : icon;
	const data = {
		'data-tone': tone,
		'data-appearance': appearance,
		'data-mode': mode !== 'chip' ? mode : undefined,
		'data-size': size !== 'md' ? size : undefined,
		'data-interactive': isInteractive ? '' as const : undefined,
		'data-removable': isRemovable ? '' as const : undefined,
		'data-disabled': disabled ? '' as const : undefined,
		'data-selected': isSelected ? '' as const : undefined,
		'data-value': value,
	};
	const body = (
		<>
			{leadingIcon && (
				<span className={styles.icon} aria-hidden>
					{leadingIcon}
				</span>
			)}
			<span className={styles.label}>
				{children}
			</span>
		</>
	);
	const remove = isRemovable
		? (
			<ChipRemoveButton
				label={removeLabel ?? t('chip.remove')}
				disabled={disabled}
				onClick={(event) => {
					event.stopPropagation();
					onRemove?.(value);
				}}
			/>
		)
		: null;

	const isButton = isInteractive && !isRemovable;
	const Tag = (isButton ? 'button' : 'span') as ElementType;
	const buttonDomProps = {
		type: 'button' as const,
		disabled,
	};
	const buttonProps = {
		'aria-pressed': ariaPressedValue,
		onClick,
	};
	const mouseDown = preventBlur
		? uEvMerge(onMouseDown, preventDefaultMouseDown)
		: onMouseDown;

	return (
		<Tag
			ref={rootRef as Ref<HTMLButtonElement | HTMLSpanElement>}
			{...(Tag === 'button' ? buttonDomProps : null)}
			className={classNames}
			{...rest}
			{...data}
			{...(isButton ? buttonProps : null)}
			onMouseDown={mouseDown}
			aria-disabled={disabled || undefined}
		>
			{splitInteractive ? (
				<button
					type='button'
					className={cn(unstyled.control, styles.action)}
					onClick={onClick}
					aria-pressed={ariaPressedValue}
					disabled={disabled}
				>
					{body}
				</button>
			) : body}
			{remove}
		</Tag>
	);
};

/**
 * Горизонтальная группа чипов (`role="group"`).
 * Упаковка влево, flex-перенос и одинаковый `gap` в каждом ряду.
 * Последний неполный ряд оставляет пустой хвост — это ожидаемо.
 * Выбор — `onSelect` с делегированием по `data-value` (per-chip `onClick` сохранён).
 *
 * @component
 * @example
 * <ChipGroup aria-label="Фильтры" onSelect={setFilter}>
 *   <Chip selected value="active">Активные</Chip>
 * </ChipGroup>
 */
export const ChipGroup = ({
	children,
	'aria-label': ariaLabel,
	gap = 'md',
	onSelect,
	onClick,
	className,
	rootRef,
	...rest
}: ChipGroupProps) => {
	const {t} = useLocale(localeFallback);
	const handleClick = (event: MouseEvent<HTMLDivElement>) => {
		onClick?.(event);
		if ((event.target as HTMLElement).closest('[data-chip-action="remove"]')) return;
		if (!onSelect) return;
		const node = (event.target as HTMLElement).closest('[data-value]');
		const value = node?.getAttribute('data-value');
		if (value != null) onSelect(value);
	};
	// GroupGap md/sm/lg — space-2/1/3. У Flex это sm/xs/md; токена 2xs нет.
	const inlineGap = gap === 'sm' ? 'xs' : gap === 'lg' ? 'md' : 'sm';

	return (
		<Flex
			align='center'
			width='auto'
			{...rest}
			role='group'
			gap={inlineGap}
			className={className}
			rootRef={rootRef as Ref<HTMLElement>}
			aria-label={ariaLabel ?? t('chip.groupChips')}
			onClick={onSelect || onClick ? handleClick : undefined}
		>
			{children}
		</Flex>
	);
};
