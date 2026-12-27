import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {WheelTimePicker, type TimeValue, type WheelTimePickerProps} from './WheelTimePicker';
import {Card} from '../Card/Card';
import {Button} from '../Button/Button';
import {Text} from '../Text/Text';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

const formatTime = (value: TimeValue) => {
	const hours = value.hours < 10 ? `0${value.hours}` : `${value.hours}`;
	const minutes = value.minutes < 10 ? `0${value.minutes}` : `${value.minutes}`;
	return `${hours}:${minutes}`;
};

export default {
	title: 'altum/Components/WheelTimePicker',
	component: WheelTimePicker,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Попап времени из двух барабанов: часы 00–23 и минуты 00–59.',
	),
	argTypes: {
		value: {control: false},
		onChangeValue: {action: 'onChangeValue'},
		active: {control: 'boolean'},
		loop: {control: 'boolean'},
		minuteStep: {
			control: {
				type: 'number',
				min: 1,
				step: 1
			},
		},
		compact: {control: 'boolean'},
	},
} satisfies Meta<typeof WheelTimePicker>;

export const Playground: Story<WheelTimePickerProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [val, setVal] = useState<TimeValue | null>({
			hours: 14,
			minutes: 30
		});
		return (
			<Flex direction='column' gap='sm'>
				<WheelTimePicker
					{...args}
					value={val}
					onChangeValue={(next) => {
						args.onChangeValue?.(next);
						setVal(next);
					}}
				/>
				<Text size='sm' color='muted'>
					{val ? formatTime(val) : '—'}
				</Text>
			</Flex>
		);
	},
	args: {
		active: true,
		loop: false,
		minuteStep: 1,
		compact: false,
	},
	parameters: story('Клик по числу или прокрутка колонки сразу меняют значение.'),
};

export const CompactLoop: Story<WheelTimePickerProps> = {
	name: 'Variants: Compact loop',
	render: function CompactLoopRender(args) {
		const [val, setVal] = useState<TimeValue | null>({
			hours: 9,
			minutes: 30
		});
		const [changes, setChanges] = useState<TimeValue[]>([]);
		return (
			<Flex direction='column' gap='sm'>
				<WheelTimePicker
					{...args}
					value={val}
					onChangeValue={(next) => {
						args.onChangeValue?.(next);
						setVal(next);
						setChanges((current) => [...current, next]);
					}}
				/>
				<Text
					size='sm'
					color='muted'
					data-testid='wheel-time-picker-value'
				>
					{val ? formatTime(val) : '—'}
				</Text>
				<output hidden data-testid='wheel-time-picker-changes'>
					{JSON.stringify(changes)}
				</output>
			</Flex>
		);
	},
	args: {
		active: true,
		loop: true,
		minuteStep: 1,
		compact: true,
	},
	parameters: story('Компактный трёхстрочный барабан с зацикливанием: прокрутка часов и минут идёт по кругу, значение меняется кликом или прокруткой.'),
};

export const MinuteStep: Story<WheelTimePickerProps> = {
	name: 'Variants: Minute step',
	render: function MinuteStepRender() {
		const [val, setVal] = useState<TimeValue | null>({
			hours: 14,
			minutes: 32
		});
		return (
			<Flex direction='column' gap='sm'>
				<WheelTimePicker
					value={val}
					onChangeValue={setVal}
					minuteStep={5}
				/>
				<Text
					size='sm'
					color='muted'
					data-testid='wheel-time-picker-value'
				>
					{val ? formatTime(val) : '—'}
				</Text>
			</Flex>
		);
	},
	parameters: story('`minuteStep={5}` оставляет значения 00, 05, 10 и так далее; внешнее 14:32 не нормализуется автоматически.'),
};

export const EmptyValue: Story<WheelTimePickerProps> = {
	name: 'Edge cases: Empty value',
	render: function EmptyValueRender() {
		const [val, setVal] = useState<TimeValue | null>(null);
		return (
			<Flex direction='column' gap='sm'>
				<WheelTimePicker value={val} onChangeValue={setVal} />
				<Text size='sm' color='muted'>
					{val ? formatTime(val) : 'null → визуально 00:00'}
				</Text>
			</Flex>
		);
	},
	parameters: story('Пустое значение: барабаны на `00:00`. Первый выбор отдаёт полное время.'),
};

export const ExternalSync: Story<WheelTimePickerProps> = {
	name: 'Compositions: External sync',
	render: function ExternalSyncRender(args) {
		const [val, setVal] = useState<TimeValue | null>({
			hours: 9,
			minutes: 15
		});
		return (
			<Flex direction='column' gap='sm'>
				<WheelTimePicker
					{...args}
					value={val}
					onChangeValue={(next) => {
						args.onChangeValue?.(next);
						setVal(next);
					}}
				/>
				<Text
					size='sm'
					color='muted'
					data-testid='wheel-time-picker-value'
				>
					{val ? formatTime(val) : '—'}
				</Text>
				<Flex
					align='center'
					width='auto'
					gap='sm'
				>
					<Button
						size='sm'
						onClick={() => setVal({
							hours: 14,
							minutes: 30
						})}
					>
						14:30
					</Button>
					<Button
						size='sm'
						onClick={() => setVal({
							hours: 0,
							minutes: 0
						})}
					>
						00:00
					</Button>
					<Button
						size='sm'
						onClick={() => setVal({
							hours: 23,
							minutes: 59
						})}
					>
						23:59
					</Button>
					<Button
						size='sm'
						tone='neutral'
						appearance='ghost'
						onClick={() => setVal(null)}
					>
						null
					</Button>
				</Flex>
			</Flex>
		);
	},
	parameters: story('Смена `value` снаружи прокручивает оба барабана без smooth.'),
};

export const NarrowCard: Story<WheelTimePickerProps> = {
	name: 'Edge cases: Narrow card',
	render: function NarrowCardRender() {
		const [val, setVal] = useState<TimeValue | null>({
			hours: 18,
			minutes: 5
		});
		return (
			<Card style={{width: 220}}>
				<WheelTimePicker value={val} onChangeValue={setVal} />
			</Card>
		);
	},
	parameters: story('На карточке ~220px без горизонтального скролла.'),
};
