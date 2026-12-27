import {useLayoutEffect, useRef, useState, type RefObject} from 'react';
import {observeScroll, readScrollEdges, type ScrollEdges} from '../core/utils/scroll';

export function useScrollEdges(
	scrollRef: RefObject<HTMLElement | null>,
	contentRef?: RefObject<HTMLElement | null>,
	onLayout?: () => void,
): ScrollEdges {
	const [edges, setEdges] = useState<ScrollEdges>({
		start: false,
		end: false,
		overflow: false
	});
	const layoutRef = useRef(onLayout);
	layoutRef.current = onLayout;

	useLayoutEffect(() => {
		const node = scrollRef.current;
		if (!node) return undefined;
		let frame = 0;
		let pendingLayout = false;
		const apply = () => {
			if (pendingLayout) {
				pendingLayout = false;
				layoutRef.current?.();
			}
			const next = readScrollEdges(node);
			setEdges((previous) => (
				previous.start === next.start
				&& previous.end === next.end
				&& previous.overflow === next.overflow
					? previous
					: next
			));
		};
		const schedule = (reason: 'scroll' | 'layout') => {
			pendingLayout ||= reason === 'layout';
			if (frame) return;
			frame = requestAnimationFrame(() => {
				frame = 0;
				apply();
			});
		};
		layoutRef.current?.();
		apply();
		const unbind = observeScroll(node, schedule, contentRef?.current, true);
		return () => {
			unbind();
			if (frame) cancelAnimationFrame(frame);
		};
	}, [contentRef, scrollRef]);

	return edges;
}
