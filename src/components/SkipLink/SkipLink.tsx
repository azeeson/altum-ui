import type {
	SkipLinkProps,
} from './SkipLink.types';
export type {
	SkipLinkProps,
} from './SkipLink.types';

import styles from './SkipLink.module.css';
import {cn} from '../../core/utils/cn';
import {useLocale} from '../../locales/localeContext';
import {skipLinkRu as ru_skipLink} from '../../locales/domains/navigation';

const localeFallback = {
	skipLink: ru_skipLink,
};

/**
 * «Перейти к содержимому» — появляется при фокусе (a11y-база).
 *
 * @component
 * @example
 * <SkipLink href="#main">К содержимому</SkipLink>
 * ...
 * <main id="main">...</main>
 */
export const SkipLink = ({
	href = '#main',
	children,
	className,
	rootRef,
	...rest
}: SkipLinkProps) => {
	const {t} = useLocale(localeFallback);
	return (
		<a
			ref={rootRef}
			href={href}
			className={cn(styles.skipLink, className)}
			{...rest}
		>
			{children ?? t('skipLink.label')}
		</a>
	);
};
