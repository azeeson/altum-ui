/**
 * Компиляционный контракт: `SegmentedControl` типизирует значение по `multiple`.
 * Файл не входит в граф сборки — его проверяет `npm run typecheck`.
 */
import type {SegmentedControlProps} from './SegmentedControl';
import {SegmentedControl} from './SegmentedControl';

const options = [
	{
		label: 'A',
		value: 'a'
	},
	{
		label: 'B',
		value: 'b'
	},
];

export const single = (
	<SegmentedControl
		options={options}
		value='a'
		onChangeValue={(value) => {
			const next: string = value;
			void next;
		}}
	/>
);

export const multiple = (
	<SegmentedControl
		multiple
		options={options}
		value={['a']}
		onChangeValue={(value) => {
			const next: string[] = value;
			void next;
		}}
	/>
);

export const multipleProps: SegmentedControlProps<string, true> = {
	options,
	multiple: true,
	value: ['a'],
	onChangeValue: (value) => {
		const next: string[] = value;
		void next;
	},
};

// @ts-expect-error single: value должен быть string
export const singleWrong = <SegmentedControl options={options} value={['a']} />;

export const multipleWrong: SegmentedControlProps<string, true> = {
	options,
	multiple: true,
	// @ts-expect-error multiple: value должен быть string[]
	value: 'a',
};
