import type {Meta} from '@storybook/react';
import React from 'react';
import {SafeArea, SafeAreaProps} from './SafeArea';
import {Text} from '../Text/Text';
import {Button} from '../Button/Button';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

const demoSurface: React.CSSProperties = {
	background: 'var(--altum-color-surface-subtle)',
	border: '1px solid var(--altum-color-input-border)',
	borderRadius: 'var(--altum-g-radius)',
	minHeight: 80,
};

export default {
	title: 'altum/Mobile/SafeArea',
	component: SafeArea,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Отступы под notch / home-indicator через `env(safe-area-inset-*)`. '
		+ 'Для mobile / PWA / WebView с `viewport-fit=cover`: шапки, футеры, полноэкранные экраны. '
		+ 'На десктопе insets = 0. Не оборачивайте bleed-фон — только интерактивный контент.',
	),
} satisfies Meta<typeof SafeArea>;

export const Playground: Story<SafeAreaProps> = {
	name: 'Playground',
	render: (args) => (
		<div style={{
			maxWidth: 360,
			...demoSurface
		}}
		>
			<SafeArea {...args} padding='var(--altum-g-space-3)'>
				<Text size='sm'>
					Контент с отступами safe-area со всех сторон.
				</Text>
			</SafeArea>
		</div>
	),
	args: {
		edges: 'all',
	},
	parameters: story('Все края (`edges="all"`) + доп. padding.'),
};

export const WithEdges: Story<SafeAreaProps> = {
	name: 'Variants: With edges',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 360}}
		>
			<div style={demoSurface}>
				<SafeArea edges='top' padding='var(--altum-g-space-3)'>
					<Text size='sm'>
						Только верх (edges=«top»)
					</Text>
				</SafeArea>
			</div>
			<div style={demoSurface}>
				<SafeArea edges='bottom' padding='var(--altum-g-space-3)'>
					<Text size='sm'>
						Только низ (edges=«bottom»)
					</Text>
				</SafeArea>
			</div>
			<div style={demoSurface}>
				<SafeArea edges='x' padding='var(--altum-g-space-3)'>
					<Text size='sm'>
						Горизонталь (edges=«x»)
					</Text>
				</SafeArea>
			</div>
			<div style={demoSurface}>
				<SafeArea edges={['top', 'left', 'right']} padding='var(--altum-g-space-3)'>
					<Text size='sm'>
						Массив краёв: top, left, right
					</Text>
				</SafeArea>
			</div>
		</Flex>
	),
	parameters: story('Разные комбинации `edges` для mobile-first layout.'),
};

export const Compositions: Story<SafeAreaProps> = {
	name: 'Compositions: Mobile page shell',
	render: () => (
		<div style={{
			maxWidth: 360,
			overflow: 'hidden',
			...demoSurface,
		}}
		>
			<SafeArea
				as='header'
				edges={['top', 'left', 'right']}
				padding='var(--altum-g-space-3)'
			>
				<Text weight='bold'>
					Заголовок экрана
				</Text>
			</SafeArea>
			<SafeArea
				as='main'
				edges={['left', 'right']}
				padding='var(--altum-g-space-3)'
			>
				<Flex direction='column' gap='sm'>
					<Text size='sm'>
						Содержимое страницы с учётом боковых safe-area отступов.
					</Text>
					<Button size='sm'>
						Действие
					</Button>
				</Flex>
			</SafeArea>
			<SafeArea
				as='footer'
				edges={['bottom', 'left', 'right']}
				padding='var(--altum-g-space-3)'
			>
				<Text size='xs' color='muted'>
					Нижняя панель с home-indicator inset
				</Text>
			</SafeArea>
		</div>
	),
	parameters: story('`SafeArea` в header / main / footer мобильной оболочки.'),
};

export const EdgeCases: Story<SafeAreaProps> = {
	name: 'Edge cases: No edges and long content',
	render: () => (
		<Flex
			direction='column'
			gap='md'
			style={{maxWidth: 320}}
		>
			<div style={demoSurface}>
				<SafeArea edges={[]}>
					<Text size='sm'>
						Без safe-area краёв: компонент не добавляет отступы.
					</Text>
				</SafeArea>
			</div>
			<div style={demoSurface}>
				<SafeArea
					edges='all'
					padding='var(--altum-g-space-2)'
				>
					<Text size='sm'>
						Очень длинный текст в узком контейнере с включёнными safe-area краями.
						Он должен переноситься, не выходя за пределы поверхности.
					</Text>
				</SafeArea>
			</div>
		</Flex>
	),
	parameters: story('Пустой массив `edges` и длинный контент в узком контейнере.'),
};
