import type {ComponentPropsWithoutRef, ElementType, Ref} from 'react';
import type {FlexAlign, FlexJustify, SpacingValue} from '../../types';

/** Направление главной оси `Flex`. */
export type FlexDirection = 'row' | 'column';

/**
 * Свойства `Flex`.
 * Геометрия — `data-*`, промежуток — `--altum-flex-gap`.
 */
export interface FlexProps extends ComponentPropsWithoutRef<'div'> {
	as?: ElementType;
	/** @default 'row' */
	direction?: FlexDirection;
	/** @default 'md' */
	gap?: SpacingValue;
	/** @default 'stretch' */
	align?: FlexAlign;
	/** @default 'start' */
	justify?: FlexJustify;
	/** `false` — без переноса. По умолчанию перенос включён. */
	wrap?: boolean;
	/** Ширина контейнера. @default 'full' */
	width?: 'auto' | 'full';
	/** DOM-узел корня. */
	rootRef?: Ref<HTMLElement>;
}

/**
 * Свойства `Flex.Item`.
 */
export interface FlexItemProps extends ComponentPropsWithoutRef<'div'> {
	as?: ElementType;
	/** Занять оставшееся место по главной оси. @default false */
	grow?: boolean;
	/** Разрешить сжатие. @default true */
	shrink?: boolean;
	/** DOM-узел ячейки. */
	rootRef?: Ref<HTMLElement>;
}
