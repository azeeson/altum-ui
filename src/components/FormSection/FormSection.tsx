import type {FormSectionProps} from './FormSection.types';
export type {
	FormSectionVariant,
	FormSectionRowAlign,
	FormSectionRowLayout,
	FormSectionProps,
	FormSectionGroupProps,
	FormSectionRowProps,
	FormSectionActionProps,
} from './FormSection.types';

import {useFallbackId} from '../../core/utils/useFallbackId';
import {cn} from '../../core/utils/cn';
import {Text} from '../Text/Text';
import styles from './FormSection.module.css';
import {
	FormSectionAction,
	FormSectionGroup,
	FormSectionRow,
} from './FormSection.slots';
import {Flex} from '../Flex';

/**
 * Семантическая секция настроек: uppercase-заголовок, описание, дети и футер.
 * Слоты: `FormSection.Group` / `Group.Row` / `Group.Action`.
 * `variant`, `divided` и `bleed` на корне — `data-*`; группы и строки читают их в CSS.
 *
 * @component
 * @example
 * <FormSection title="Уведомления" variant="card" divided footer="Часовой пояс — Москва">
 *   <FormSection.Group>
 *     <FormSection.Group.Row label="Пуш">…</FormSection.Group.Row>
 *     <FormSection.Group.Action title="Часовой пояс" onClick={() => {}} />
 *   </FormSection.Group>
 * </FormSection>
 */
function FormSectionRoot({
	variant = 'plain',
	divided = false,
	bleed,
	flush = false,
	title,
	description,
	footer,
	className,
	children,
	rootRef,
	id: providedId,
	...rest
}: FormSectionProps) {
	const titleId = useFallbackId(providedId ? `${providedId}-title` : undefined);
	const resolvedBleed = bleed ?? (flush ? 'lg' : 'none');

	return (
		<Flex
			direction='column'
			{...rest}
			as='section'
			rootRef={rootRef}
			id={providedId}
			gap='md'
			className={cn(styles.root, className)}
			data-variant={variant !== 'plain' ? variant : undefined}
			data-divided={divided ? '' : undefined}
			data-bleed={variant === 'plain' && resolvedBleed !== 'none' ? resolvedBleed : undefined}
			aria-labelledby={title != null ? titleId : undefined}
		>
			{title != null ? (
				<Text
					as='h2'
					id={titleId}
					size='xs'
					weight='medium'
					color='secondary'
					className={styles.title}
				>
					{title}
				</Text>
			) : null}
			{description != null ? (
				<Text
					as='p'
					size='xs'
					color='muted'
				>
					{description}
				</Text>
			) : null}
			{children}
			{footer != null ? (
				<Text
					as='p'
					size='xs'
					color='muted'
				>
					{footer}
				</Text>
			) : null}
		</Flex>
	);
}

const FormSectionGroupWithSlots = Object.assign(FormSectionGroup, {
	Row: FormSectionRow,
	Action: FormSectionAction,
});

type FormSectionComponent = typeof FormSectionRoot & {
	Group: typeof FormSectionGroupWithSlots;
};

/**
 * Семантическая секция настроек со слотами `Group` / `Group.Row` / `Group.Action`.
 */
export const FormSection = Object.assign(FormSectionRoot, {
	Group: FormSectionGroupWithSlots,
}) as FormSectionComponent;
