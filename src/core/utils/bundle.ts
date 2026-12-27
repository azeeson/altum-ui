import {useContext, type Context, type Ref} from 'react';
export {handleRovingFocus} from './roving';

export const setRef = <T, >(ref: Ref<T> | null | undefined, value: T | null) => {
	if (!ref) return;
	if (typeof ref === 'function') {
		ref(value);
		return;
	}
	(ref as {current: T | null}).current = value;
};

/**
 * Сливает два рефа в один callback-реф.
 * Заменяет `composeRefs` и инлайновые callback-рефы в JSX.
 */
export const uRef = <T, >(r1?: Ref<T> | null, r2?: Ref<T> | null) => (node: T | null) => {
	setRef(r1, node);
	setRef(r2, node);
};

/**
 * Перехватчик события: опционально гасит действие и всплытие, затем вызывает колбэк.
 * `stop` — `stopPropagation`. `prev` — `preventDefault` (если не задан, гасится вместе со `stop`).
 */
type StoppableEvent = {
	preventDefault: () => void;
	stopPropagation: () => void;
	defaultPrevented?: boolean;
};

export const uEv = <E extends StoppableEvent>(
	cb?: (event: E) => void,
	stop?: boolean,
	prev?: boolean,
) => (event: E) => {
	if (prev || (prev === undefined && stop)) event.preventDefault();
	if (stop) event.stopPropagation();
	cb?.(event);
};

/**
 * Цепочка двух обработчиков: сначала `a`, затем `b`, если `defaultPrevented` ещё false.
 * Без промежуточных массивов / Object.keys.
 */
export const uEvMerge = <E extends {defaultPrevented: boolean}>(
	a?: (event: E) => void,
	b?: (event: E) => void,
) => (
	!a ? b : !b ? a : (event: E) => {
		a(event);
		if (!event.defaultPrevented) b(event);
	}
);

/** Склеивает id для `aria-describedby` / `aria-labelledby`. Пустая строка не попадает в атрибут. */
export const ariaIds = (...ids: Array<string | false | null | undefined>) => (
	ids.filter(Boolean).join(' ') || undefined
);

/**
 * Контекст или исключение, если его значение `null` или `undefined`.
 * Значения `false` и `0` считаются присутствующими.
 */
// Хук спрятан в микро-утилиту ядра: вызывается только из компонента.
export const getCtx = <T, >(context: Context<T>, message: string): NonNullable<T> => {
	// getCtx — хук ядра; имя зафиксировано в API, не use*.
	// eslint-disable-next-line react-hooks/rules-of-hooks
	const value = useContext(context);
	if (value === null || value === undefined) throw new Error(message);
	return value as NonNullable<T>;
};
