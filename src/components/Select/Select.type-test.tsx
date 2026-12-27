/**
 * Компиляционный контракт: `Select` типизирует значение по `selectionMode`.
 * Файл не входит в граф сборки — его проверяет `npm run typecheck`.
 */
import type {SelectProps} from './Select';
import {Select} from './Select';

const options = [
	{
		value: 'a',
		label: 'A'
	},
	{
		value: 'b',
		label: 'B',
		parent: 'a'
	},
];

export const single = (
	<Select
		options={options}
		value='a'
		onChangeValue={(value) => {
			const next: string = value;
			void next;
		}}
	/>
);

export const singleDefault = (
	<Select
		options={options}
		defaultValue='a'
	/>
);

export const multiple = (
	<Select
		options={options}
		selectionMode='multiple'
		value={['a']}
		onChangeValue={(value) => {
			const next: string[] = value;
			void next;
		}}
	/>
);

export const path = (
	<Select
		options={options}
		selectionMode='path'
		value={['a', 'b']}
		onChangeValue={(value) => {
			const next: string[] = value;
			void next;
		}}
	/>
);

export const singleProps: SelectProps<'single'> = {
	options,
	value: 'a',
	onChangeValue: (value) => {
		const next: string = value;
		void next;
	},
};

export const multipleProps: SelectProps<'multiple'> = {
	options,
	selectionMode: 'multiple',
	value: ['a'],
	onChangeValue: (value) => {
		const next: string[] = value;
		void next;
	},
};

export const pathProps: SelectProps<'path'> = {
	options,
	selectionMode: 'path',
	value: ['a', 'b'],
	onChangeValue: (value) => {
		const next: string[] = value;
		void next;
	},
};

// @ts-expect-error single: value должен быть string
export const singleWrong = <Select options={options} value={['a']} />;

export const multipleWrong: SelectProps<'multiple'> = {
	options,
	selectionMode: 'multiple',
	// @ts-expect-error multiple: value должен быть string[]
	value: 'a',
};

// @ts-expect-error multiple без selectionMode не принимает массив
export const multipleWithoutMode = <Select options={options} value={['a']} />;

// @ts-expect-error single: onChangeValue получает string, не string[]
export const singleWrongChange = <Select options={options} onChangeValue={(value: string[]) => { void value; }} />;
