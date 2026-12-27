import {useLayoutEffect, useRef, type MutableRefObject, type Ref, type RefCallback} from 'react';
import {setRef} from '../core/utils/bundle';

export type JoinedRefState<T> = {
	node: MutableRefObject<T | null>;
	ext: Ref<T> | null | undefined;
	set: RefCallback<T>;
	sync: (externalRef: Ref<T> | null | undefined) => void;
};

/**
 * Состояние склейки внутреннего и внешнего ref.
 * Узел может появиться позже первого рендера (портал, условный рендер), поэтому
 * callback-реф пишет и во внешний ref: одного layout-эффекта недостаточно,
 * если внешний ref не менялся между рендерами.
 * `sync` вызывается из layout-эффекта: переносит узел на новый внешний ref.
 */
export function createJoinedRefState<T>(externalRef?: Ref<T> | null): JoinedRefState<T> {
	const state: JoinedRefState<T> = {
		node: {current: null},
		ext: externalRef ?? null,
		set: (node) => {
			state.node.current = node;
			setRef(state.ext, node);
			if (node === null) state.ext = null;
		},
		sync: (next) => {
			if (state.ext === next) return;
			setRef(state.ext, null);
			state.ext = next;
			setRef(state.ext, state.node.current);
		},
	};
	return state;
}

export const useJoinedRef = <T, >(externalRef?: Ref<T> | null) => {
	const joinedRef = useRef<JoinedRefState<T> | null>(null);
	if (joinedRef.current === null) {
		joinedRef.current = createJoinedRefState(externalRef);
	}

	const state = joinedRef.current;
	useLayoutEffect(() => {
		state.sync(externalRef);
	});
	return [state.node, state.set] as const;
};
