import type {
	ChipProps,
	ChipGroupProps,
} from './Chip.types';
export type {
	ChipVariant,
	ChipMode,
	ChipProps,
	ChipGroupProps,
} from './Chip.types';

import {useCallback, type ElementType, type MouseEvent, type Ref} from 'react';
import {IconCross} from '../../icons/icons/IconCross';
import styles from './Chip.module.css';
import focusRing from '../../styles/focusRing.module.css';
import unstyled from '../../styles/unstyledControl.module.css';
import status from '../../styles/status.module.css';
import {cn} from '../../core/utils/cn';
import {useLocale} from '../../locales/localeContext';
import {ruSlice as ru_chip} from '../../locales/slices/chip.ru';

const localeFallback = {
	chip: ru_chip,
};

function ChipRemoveButton({label}: {label: string}) {
	return (
		<button
			type='button'
			className={cn(unstyled.control, styles.removeBtn)}
			data-chip-action='remove'
			aria-label={label}
		>
			<IconCross />
		</button>
	);
}

/**
 * Компактная метка: чип, тег или toggle-фильтр (`mode`).
 * Secondary / tinted читают `--altum-color-chip-*`.
 *
 * @component
 * @example
 * <Chip mode="toggle" variant="tinted" onClick={() => toggle('react')}>React</Chip>
 * <Chip mode="tag" variant="success">Готово</Chip>
 */
export const Chip = ({
	variant = 'secondary',
	size = 'md',
	mode = 'chip',
	children,
	onRemove,
	onClick,
	disabled = false,
	icon,
	className,
	removeLabel,
	rootRef,
	value,
	'aria-pressed': ariaPressed,
	...rest
}: ChipProps) => {
	const {t} = useLocale(localeFallback);
	const isTag = mode === 'tag';
	const isToggle = mode === 'toggle';
	const isRemovable = !!onRemove && !disabled;
	const isInteractive = !!onClick && !disabled;
	const splitInteractive = isInteractive && isRemovable;
	const classNames = cn(isInteractive && focusRing.ring, styles.chip, status[variant], className);
	const data = {
		'data-variant': variant !== 'secondary' ? variant : undefined,
		'data-size': size !== 'md' ? size : undefined,
		'data-mode': mode !== 'chip' ? mode : undefined,
		'data-interactive': isInteractive ? '' as const : undefined,
		'data-removable': isRemovable ? '' as const : undefined,
		'data-disabled': disabled ? '' as const : undefined,
		'data-value': value,
	};
	const body = (
		<>
			{icon && (
				<span className={styles.icon} aria-hidden={isTag || undefined}>
					{icon}
				</span>
			)}
			<span className={styles.label}>
				{children}
			</span>
		</>
	);
	const remove = isRemovable
		? <ChipRemoveButton label={removeLabel ?? t('chip.remove')} />
		: null;

	const handleRootClick = (event: MouseEvent<HTMLElement>) => {
		const removeBtn = (event.target as HTMLElement).closest('[data-chip-action="remove"]');
		if (removeBtn && event.currentTarget.contains(removeBtn)) {
			event.stopPropagation();
			onRemove?.(value);
			return;
		}
		onClick?.(event as MouseEvent<HTMLButtonElement | HTMLSpanElement>);
	};

	const isButton = isInteractive && !isRemovable;
	const Tag = (isButton ? 'button' : 'span') as ElementType;
	const buttonDomProps = {
		type: 'button' as const,
		disabled,
	};
	const buttonProps = {
		'aria-pressed': ariaPressed ?? (isToggle ? true : undefined),
		onClick,
	};
	const spanProps = {
		onClick: isRemovable || isInteractive ? handleRootClick : undefined,
	};

	return (
		<Tag
			ref={rootRef as Ref<HTMLButtonElement | HTMLSpanElement>}
			{...(Tag === 'button' ? buttonDomProps : null)}
			className={classNames}
			{...rest}
			{...data}
			{...(Tag === 'button' ? buttonProps : spanProps)}
			aria-disabled={disabled || undefined}
		>
			{splitInteractive ? (
				<button
					type='button'
					className={cn(unstyled.control, styles.action)}
					onClick={onClick}
					aria-pressed={ariaPressed ?? (isToggle || undefined)}
					disabled={disabled}
				>
					{body}
				</button>
			) : body}
			{remove}
		</Tag>
	);
};

function ChipGroupView({
	children,
	'aria-label': ariaLabel,
	gap = 'md',
	onSelect,
	onClick,
	className,
	style,
	rootRef,
	...rest
}: Omit<ChipGroupProps, 'mode'>) {
	const handleClick = useCallback((event: MouseEvent<HTMLDivElement>) => {
		onClick?.(event);
		if ((event.target as HTMLElement).closest('[data-chip-action="remove"]')) return;
		if (!onSelect) return;
		const node = (event.target as HTMLElement).closest('[data-value]');
		const value = node?.getAttribute('data-value');
		if (value != null) onSelect(value);
	}, [onClick, onSelect]);

	return (
		<div
			ref={rootRef}
			className={cn(styles.chipGroup, className)}
			style={style}
			{...rest}
			role='group'
			aria-label={ariaLabel}
			data-gap={gap !== 'md' ? gap : undefined}
			onClick={onSelect || onClick ? handleClick : undefined}
		>
			{children}
		</div>
	);
}

function LocalizedChipGroup({
	mode = 'chip',
	...props
}: ChipGroupProps) {
	const {t} = useLocale(localeFallback);

	return (
		<ChipGroupView
			{...props}
			aria-label={mode === 'tag' ? t('chip.groupTags') : t('chip.groupChips')}
		/>
	);
}

/**
 * Горизонтальная группа чипов / тегов (`role="group"`).
 * Упаковка влево, flex-перенос и одинаковый `gap` в каждом ряду.
 * Последний неполный ряд оставляет пустой хвост — это ожидаемо.
 * Выбор — `onSelect` с делегированием по `data-value` (per-chip `onClick` сохранён).
 *
 * @component
 * @example
 * <ChipGroup aria-label="Фильтры" onSelect={setFilter}>
 *   <Chip mode="toggle" value="active">Активные</Chip>
 * </ChipGroup>
 */
export const ChipGroup = ({
	mode = 'chip',
	...props
}: ChipGroupProps) => {
	if (props['aria-label'] == null) return <LocalizedChipGroup {...props} mode={mode} />;
	return <ChipGroupView {...props} />;
};
