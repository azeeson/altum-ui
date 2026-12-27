import type {ButtonProps} from '../../Button/Button.types';
import {ButtonIcon} from '../../ButtonIcon/ButtonIcon';
import {IconCross} from '../../../icons/icons/IconCross';
import overlayClose from '../../../styles/overlayClose.module.css';
import {cn} from '../../../core/utils/cn';
import {useLocale} from '../../../locales/localeContext';
import {commonRu as ru_common} from '../../../locales/domains/common';

const localeFallback = {
	common: ru_common,
};

type CloseControlProps = Omit<
	ButtonProps<true>,
	'prefix' | 'postfix' | 'children' | 'loading' | 'fullWidth' | 'aria-label'
> & {'aria-label'?: string};

/**
 * Крестик закрытия overlay: `ButtonIcon` и chrome `overlayClose`.
 * Внутренний узел — не экспорт библиотеки и не сторис.
 *
 * @component
 * @example
 * <CloseControl onClick={onClose} />
 */
export function CloseControl({
	'aria-label': ariaLabel,
	className,
	...props
}: CloseControlProps) {
	const {t} = useLocale(localeFallback);

	return (
		<ButtonIcon
			tone='neutral'
			appearance='ghost'
			className={cn(overlayClose.close, className)}
			aria-label={ariaLabel ?? t('common.close')}
			icon={<IconCross aria-hidden />}
			{...props}
		/>
	);
}
