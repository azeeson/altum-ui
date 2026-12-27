import type {
	FormSectionActionProps,
	FormSectionGroupProps,
	FormSectionRowProps,
} from './FormSection.types';

import type {CSSProperties, Ref} from 'react';
import {cn} from '../../core/utils/cn';
import {toCssSize} from '../../core/utils/cssSize';
import {IconChevronRight} from '../../icons/icons/IconChevronRight';
import {Item} from '../Item/Item';
import {Text} from '../Text/Text';
import styles from './FormSection.module.css';
import statusStyles from '../../styles/status.module.css';
import {Flex} from '../Flex';

/**
 * Группа строк настроек внутри `FormSection`.
 * Поверхность и разделители — от `data-variant` / `data-divided` на секции.
 *
 * @component
 */
export function FormSectionGroup({
	className,
	children,
	rootRef,
	...rest
}: FormSectionGroupProps) {
	return (
		<div
			{...rest}
			ref={rootRef}
			className={cn(styles.group, className)}
		>
			{children}
		</div>
	);
}

/**
 * Строка «подпись + hint / контрол». `stacked` ставит контрол под подписью;
 * inline на экранах до 768px также переходит в колонку.
 *
 * @component
 */
export function FormSectionRow({
	label,
	hint,
	htmlFor,
	layout = 'inline',
	align = 'center',
	controlWidth,
	className,
	style,
	children,
	rootRef,
	...rest
}: FormSectionRowProps) {
	const hasLabel = label != null;
	const hasHint = hint != null;
	const rowStyle = controlWidth === undefined
		? style
		: {
			'--altum-form-section-control-width': toCssSize(controlWidth),
			...style,
		} as CSSProperties;

	return (
		<Flex
			width='auto'
			{...rest}
			rootRef={rootRef as Ref<HTMLElement>}
			gap='md'
			wrap={false}
			justify='between'
			align={layout === 'stacked' ? 'start' : align}
			className={cn(styles.row, className)}
			data-layout={layout === 'stacked' ? 'stacked' : undefined}
			data-control-width={controlWidth !== undefined ? '' : undefined}
			style={rowStyle}
		>
			{hasLabel || hasHint ? (
				<div className={styles.labelBlock}>
					{hasLabel ? (
						htmlFor ? (
							<label
								htmlFor={htmlFor}
								className={styles.label}
							>
								{label}
							</label>
						) : (
							<span className={styles.label}>
								{label}
							</span>
						)
					) : null}
					{hasHint ? (
						<Text
							as='p'
							size='xs'
							color='muted'
							className={styles.hint}
						>
							{hint}
						</Text>
					) : null}
				</div>
			) : null}
			<div className={styles.control}>
				{children}
			</div>
		</Flex>
	);
}

/**
 * Кликабельная строка: media, заголовок, статус (точка + текст), значение и шеврон.
 *
 * @component
 */
export function FormSectionAction({
	title,
	description,
	value,
	status,
	tone = 'warning',
	media,
	expanded,
	onClick,
	className,
	rootRef,
	...rest
}: FormSectionActionProps) {
	const meta = status != null || description != null ? (
		<>
			{status != null ? (
				<span
					className={cn(styles.status, tone !== 'muted' && statusStyles[tone])}
					data-tone={tone !== 'warning' ? tone : undefined}
				>
					<span
						className={styles.statusDot}
						aria-hidden
					/>
					{status}
				</span>
			) : null}
			{description != null ? (
				<span className={styles.hintMeta}>
					{description}
				</span>
			) : null}
		</>
	) : undefined;

	return (
		<Item
			{...rest}
			rootRef={rootRef}
			interactive
			onClick={onClick}
			media={media}
			title={title}
			description={meta}
			descriptionClassName={styles.meta}
			className={cn(styles.action, className)}
			aria-expanded={expanded === undefined ? undefined : expanded}
			actions={(
				<span className={styles.actionTrail}>
					{value != null ? (
						typeof value === 'string' || typeof value === 'number' ? (
							<Text
								size='sm'
								color='secondary'
								className={styles.value}
							>
								{value}
							</Text>
						) : (
							<span className={styles.value}>
								{value}
							</span>
						)
					) : null}
					<IconChevronRight
						size={16}
						aria-hidden
						className={styles.chevron}
						data-expanded={expanded ? '' : undefined}
					/>
				</span>
			)}
		/>
	);
}
