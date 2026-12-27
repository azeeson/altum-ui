import type {CardProps, CardSectionProps} from './Card.types';
export type {
	CardVariant,
	CardLoadingMode,
	CardProps,
	CardSectionProps,
} from './Card.types';

import type {ReactNode} from 'react';
import {createContext, useContext, useEffect} from 'react';
import {Box} from '../Box/Box';
import {Spinner} from '../Spinner/Spinner';
import {Skeleton} from '../Skeleton/Skeleton';
import styles from './Card.module.css';
import focusRing from '../../styles/focusRing.module.css';
import {cn} from '../../core/utils/cn';
import {implicitAs} from '../../core/utils/implicitAs';

type CardLoadingContextValue = {
	fallback?: ReactNode;
} | null;

const CardLoadingContext = createContext<CardLoadingContextValue>(null);

const CardHeader = ({
	className,
	rootRef,
	...props
}: CardSectionProps) => (
	<div
		ref={rootRef}
		{...props}
		className={cn(styles.header, className)}
	/>
);

const CardBody = ({
	className,
	children,
	rootRef,
	...props
}: CardSectionProps) => {
	const loading = useContext(CardLoadingContext);
	if (loading) {
		return (
			<div
				ref={rootRef}
				{...props}
				className={cn(styles.body, className)}
				data-card-skeleton=''
			>
				{loading.fallback ?? <Skeleton variant='text' lines={3} />}
			</div>
		);
	}
	return (
		<div
			ref={rootRef}
			{...props}
			className={cn(styles.body, className)}
		>
			{children}
		</div>
	);
};

const CardFooter = ({
	className,
	rootRef,
	...props
}: CardSectionProps) => (
	<div
		ref={rootRef}
		{...props}
		className={cn(styles.footer, className)}
	/>
);

const CardMedia = ({
	className,
	rootRef,
	...props
}: CardSectionProps) => (
	<div
		ref={rootRef}
		{...props}
		className={cn(styles.media, className)}
	/>
);

const CardRoot = ({
	children,
	hoverable = false,
	variant = 'outlined',
	loading = false,
	fallback,
	overlay,
	className,
	as,
	onClick,
	href,
	target,
	rel,
	download,
	role,
	radius = 'md',
	rootRef,
	...rest
}: CardProps) => {
	const resolvedAs = href
		? (as ?? 'a')
		: implicitAs(as, onClick, role);
	const interactive = Boolean(href || onClick || as === 'button' || as === 'a' || role === 'button' || hoverable);
	const loadingMode = loading === true ? 'spinner' : (loading || undefined);

	useEffect(() => {
		if (
			process.env.NODE_ENV !== 'production'
			&& onClick
			&& resolvedAs !== 'button'
			&& resolvedAs !== 'a'
			&& role !== 'button'
		) {
			console.warn(
				'Card: onClick на неинтерактивном корне. Передайте role="button" или as="a".',
			);
		}
	}, [onClick, resolvedAs, role]);

	return (
		<Box
			rootRef={rootRef}
			as={resolvedAs}
			variant={variant}
			radius={radius}
			className={cn(interactive && focusRing.outerDouble, styles.card, className)}
			{...rest}
			{...(href !== undefined ? {
				href,
				target,
				rel,
				download,
			} : null)}
			data-interactive={interactive ? '' : undefined}
			data-loading={loadingMode}
			onClick={onClick}
			role={role}
			aria-busy={loadingMode ? true : undefined}
			aria-live={loadingMode === 'spinner' ? 'polite' : undefined}
		>
			<CardLoadingContext.Provider value={loadingMode === 'skeleton' ? {fallback} : null}>
				{children}
			</CardLoadingContext.Provider>
			{loadingMode === 'spinner' ? (
				<div className={styles.loading} data-card-loading=''>
					<Spinner size='md' />
				</div>
			) : null}
			{overlay != null ? (
				<div className={styles.overlay} data-card-overlay=''>
					{overlay}
				</div>
			) : null}
		</Box>
	);
};

/**
 * Карточка-поверхность на `Box`. Секции — `Card.Header`, `Card.Body`,
 * `Card.Footer`, `Card.Media`. Без этих слотов отступ стоит на корне.
 * Клик без `as` поднимает корень до `button`, `href` — до `a`.
 * Загрузка — `loading="spinner"` (Spinner поверх) или `loading="skeleton"`
 * (замена тела) и слоты `fallback` / `overlay`.
 *
 * @component
 * @example
 * <Card variant="elevated" loading="skeleton">
 *   <Card.Header>Заголовок</Card.Header>
 *   <Card.Body>Содержимое</Card.Body>
 * </Card>
 */
export const Card = Object.assign(CardRoot, {
	Header: CardHeader,
	Body: CardBody,
	Footer: CardFooter,
	Media: CardMedia,
});
