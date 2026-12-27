import type {ComponentPropsWithoutRef, ReactNode, Ref} from 'react';
import {ButtonIcon, type ButtonIconProps} from '../../components/ButtonIcon/ButtonIcon';
import {Title} from '../../components/Title/Title';
import {IconChevronLeft} from '../../icons/icons/IconChevronLeft';
import {IconChevronRight} from '../../icons/icons/IconChevronRight';
import chrome from '../../styles/calendarChrome.module.css';

interface PeriodHeaderNavButtonProps extends Omit<ButtonIconProps, 'icon' | 'aria-label'> {
	direction: 'prev' | 'next';
	label?: string;
}

export function PeriodHeaderNavButton({
	direction,
	label,
	tone = 'neutral',
	appearance = 'ghost',
	size = 'sm',
	...rest
}: PeriodHeaderNavButtonProps) {
	return (
		<ButtonIcon
			{...rest}
			tone={tone}
			appearance={appearance}
			size={size}
			icon={direction === 'prev'
				? <IconChevronLeft aria-hidden />
				: <IconChevronRight aria-hidden />}
			aria-label={label ?? (direction === 'prev' ? 'Назад' : 'Вперёд')}
		/>
	);
}

export interface PeriodHeaderProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
	title?: ReactNode;
	rootTitle?: string;
	titleId?: string;
	showTitle?: boolean;
	showTitleSpacer?: boolean;
	showNav?: boolean;
	navTone?: ButtonIconProps['tone'];
	navAppearance?: ButtonIconProps['appearance'];
	onPrev?: () => void;
	onNext?: () => void;
	prevLabel?: string;
	nextLabel?: string;
	/** Корень шапки периода. */
	rootRef?: Ref<HTMLDivElement>;
}

/**
 * Шапка периода: заголовок, пара шевронов prev/next или произвольное содержимое.
 *
 * @component
 * @example
 * <PeriodHeader title="Март 2026" onPrev={prev} onNext={next} prevLabel="Назад" nextLabel="Вперёд" />
 */
export function PeriodHeader({
	title,
	rootTitle,
	titleId,
	showTitle = true,
	showTitleSpacer = true,
	showNav = true,
	navTone = 'neutral',
	navAppearance = 'ghost',
	onPrev,
	onNext,
	prevLabel,
	nextLabel,
	rootRef,
	className = chrome.header,
	children,
	...rest
}: PeriodHeaderProps) {
	if (children === undefined && !showTitle && !showNav) return null;

	return (
		<div
			{...rest}
			ref={rootRef}
			className={className}
			title={rootTitle}
		>
			{children !== undefined ? children : (
				<>
					{showNav && (
						<PeriodHeaderNavButton
							direction='prev'
							tone={navTone}
							appearance={navAppearance}
							label={prevLabel}
							onClick={onPrev}
						/>
					)}
					{showTitle ? (
						<Title
							level={4}
							id={titleId}
							className={chrome.title}
						>
							{title}
						</Title>
					) : showTitleSpacer && (
						<span className={chrome.titleSpacer} />
					)}
					{showNav && (
						<PeriodHeaderNavButton
							direction='next'
							tone={navTone}
							appearance={navAppearance}
							label={nextLabel}
							onClick={onNext}
						/>
					)}
				</>
			)}
		</div>
	);
}
