import {test, expect} from '@playwright/test';
import {createJoinedRefState} from '../../src/hooks/useJoinedRef';

test.describe('useJoinedRef / createJoinedRefState', () => {
	test('поздний узел доходит до внешнего ref без смены ref', () => {
		const external = {current: null as HTMLElement | null};
		const state = createJoinedRefState<HTMLElement>(external);
		const node = {} as HTMLElement;

		state.set(node);

		expect(state.node.current).toBe(node);
		expect(external.current).toBe(node);
	});

	test('внешний callback-ref получает узел и очистку', () => {
		const calls: Array<HTMLElement | null> = [];
		const state = createJoinedRefState<HTMLElement>((node) => calls.push(node));
		const node = {} as HTMLElement;

		state.set(node);
		state.set(null);

		expect(calls).toEqual([node, null]);
		expect(state.ext).toBeNull();
	});

	test('detach и attach в одном коммите восстанавливаются через sync', () => {
		const external = {current: null as HTMLElement | null};
		const state = createJoinedRefState<HTMLElement>(external);
		const first = {} as HTMLElement;
		const second = {} as HTMLElement;

		state.set(first);
		state.set(null);
		state.set(second);
		state.sync(external);

		expect(external.current).toBe(second);
	});

	test('смена внешнего ref переносит узел со старого на новый', () => {
		const first = {current: null as HTMLElement | null};
		const second = {current: null as HTMLElement | null};
		const state = createJoinedRefState<HTMLElement>(first);
		const node = {} as HTMLElement;

		state.set(node);
		state.sync(second);

		expect(first.current).toBeNull();
		expect(second.current).toBe(node);
		expect(state.node.current).toBe(node);
	});
});
