import {useCallback, useLayoutEffect, useRef} from 'react';
import {addAnchorName, removeAnchorName} from '../core/utils/popover';

/** Привязывает CSS anchor-name к узлу и снимает именно установленное имя при очистке. */
export function useAnchor<T extends HTMLElement>(
	anchorName: string,
	anchorRef: {current: T | null},
): (node: T | null) => void {
	const anchorNameRef = useRef(anchorName);
	anchorNameRef.current = anchorName;
	const boundNameRef = useRef(anchorName);

	const assignAnchor = useCallback((node: T | null) => {
		const previous = anchorRef.current;
		if (previous && previous !== node) {
			removeAnchorName(previous, boundNameRef.current);
		}
		anchorRef.current = node;
		boundNameRef.current = anchorNameRef.current;
		if (node) addAnchorName(node, boundNameRef.current);
	}, [anchorRef]);

	useLayoutEffect(() => {
		const node = anchorRef.current;
		if (node) {
			addAnchorName(node, anchorName);
			boundNameRef.current = anchorName;
		}
		return () => {
			if (node) removeAnchorName(node, anchorName);
		};
	}, [anchorName, anchorRef]);

	return assignAnchor;
}
