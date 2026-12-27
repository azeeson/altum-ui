import {createElement, isValidElement, type ReactElement, type RefObject} from 'react';
import {test, expect} from '@playwright/test';
import {
	renderChildren,
	type RenderChildrenFn,
} from '../../src/core/utils/renderChildren';

type SlotProps = {
	id: string;
	'aria-describedby'?: string;
};

test.describe('renderChildren', () => {
	test('вызывает RenderChildrenFn с props и ref', () => {
		let seenProps: SlotProps | undefined;
		let seenRef: ((node: HTMLElement | null) => void) | undefined;
		const children: RenderChildrenFn<SlotProps> = (props, ref) => {
			seenProps = props;
			seenRef = ref;
			return createElement('div', {
				...props,
				ref,
			}, 'ok');
		};

		const node = renderChildren({
			children,
			props: {
				id: 'host',
				'aria-describedby': 'tip',
			},
			contentRef: null,
		});

		expect(isValidElement(node)).toBe(true);
		expect((node as ReactElement<SlotProps>).props.id).toBe('host');
		expect(seenProps).toEqual({
			id: 'host',
			'aria-describedby': 'tip',
		});
		expect(typeof seenRef).toBe('function');
	});

	test('передаёт callback-ref как есть', () => {
		let seenRef: ((node: HTMLElement | null) => void) | undefined;
		const callback = () => {};
		const node = renderChildren({
			children: (_props, ref) => {
				seenRef = ref;
				return createElement('div', {ref});
			},
			props: {id: 'host'},
			contentRef: callback,
		});

		expect(isValidElement(node)).toBe(true);
		expect(seenRef).toBe(callback);
	});

	test('нормализует RefObject в callback', () => {
		const contentRef = {current: null} as RefObject<HTMLElement | null>;
		let seenRef: ((node: HTMLElement | null) => void) | undefined;
		renderChildren({
			children: (_props, ref) => {
				seenRef = ref;
				return null;
			},
			props: {id: 'host'},
			contentRef,
		});

		expect(typeof seenRef).toBe('function');
		const node = {} as HTMLElement;
		seenRef?.(node);
		expect(contentRef.current).toBe(node);
	});

	test('без contentRef даёт безопасный noop', () => {
		let seenRef: ((node: HTMLElement | null) => void) | undefined;
		renderChildren({
			children: (_props, ref) => {
				seenRef = ref;
				return null;
			},
			props: {id: 'host'},
		});

		expect(typeof seenRef).toBe('function');
		expect(() => seenRef?.(null)).not.toThrow();
	});
});
