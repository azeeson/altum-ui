import type {Meta} from '@storybook/react';
import React from 'react';
import {ThemeProvider, useTheme, type Theme} from './ThemeProvider';
import {Button} from '../Button/Button';
import {TextField} from '../TextField/TextField';
import {Text} from '../Text/Text';
import {Box} from '../Box/Box';
import {componentParameters, story, Story} from '../../storybook/meta';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

export default {
	title: 'altum/Utilities/ThemeProvider',
	component: ThemeProvider,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Корневой провайдер light/dark: CSS-токены и `useTheme`.',
	),
	argTypes: {
		initialTheme: {
			control: {
				type: 'select',
				options: ['light', 'dark']
			},
		},
	},
} satisfies Meta<typeof ThemeProvider>;

function ThemeDemo() {
	const {theme, setTheme, toggleTheme} = useTheme();
	return (
		<Flex direction='column' gap='md'>
			<Text size='sm'>
				Текущая тема:
				{' '}
				<strong>
					{theme}
				</strong>
			</Text>
			<Flex
				align='center'
				width='auto'
				gap='sm'
			>
				<Button size='sm' onClick={toggleTheme}>
					Переключить
				</Button>
				{(['light', 'dark'] as Theme[]).map((value) => (
					<Button
						key={value}
						tone={theme === value ? 'brand' : 'neutral'}
						appearance={theme === value ? 'solid' : 'outline'}
						size='sm'
						onClick={() => setTheme(value)}
					>
						{value}
					</Button>
				))}
			</Flex>
			<Box
				variant='outlined'
				border
				style={{padding: 'var(--altum-g-space-3)'}}
			>
				<Flex direction='column' gap='sm'>
					<TextField
						label='Пример поля'
						placeholder='Текст'
						width='full'
					/>
					<Flex
						align='center'
						width='auto'
						gap='sm'
					>
						<Button  size='sm'>
							Primary
						</Button>
						<Button
							tone='brand'
							appearance='soft'
							size='sm'
						>
							Tinted
						</Button>
						<Button
							tone='neutral'
							appearance='ghost'
							size='sm'
						>
							Ghost
						</Button>
					</Flex>
				</Flex>
			</Box>
		</Flex>
	);
}

function ThemeVariantExample(
	props: Pick<
		React.ComponentProps<typeof ThemeProvider>,
		'density' | 'shape' | 'labelPosition'
	>,
) {
	return (
		<ThemeProvider
			initialTheme='light'
			{...props}
		>
			<Flex direction='column' gap='sm'>
				<TextField
					label='Поле'
					defaultValue='Значение'
					width='full'
				/>
				<Button size='sm'>
					Действие
				</Button>
			</Flex>
		</ThemeProvider>
	);
}

export const Playground: Story<React.ComponentProps<typeof ThemeProvider>> = {
	name: 'Playground',
	render: (args) => (
		<ThemeProvider {...args}>
			<ThemeDemo />
		</ThemeProvider>
	),
	args: {
		initialTheme: 'light',
	},
	parameters: story('Переключение темы через `useTheme` (вложенный ThemeProvider).'),
};

export const WithDarkInitial: Story<React.ComponentProps<typeof ThemeProvider>> = {
	name: 'Variants: With dark initial',
	render: () => (
		<ThemeProvider initialTheme='dark'>
			<ThemeDemo />
		</ThemeProvider>
	),
	parameters: story('Стартовая тема `dark` (wrapper-only, default).'),
};

export const WithDocumentApplyTo: Story<React.ComponentProps<typeof ThemeProvider>> = {
	name: 'Edge cases: Document applyTo',
	render: () => (
		<ThemeProvider initialTheme='dark' applyTo='document'>
			<ThemeDemo />
		</ThemeProvider>
	),
	parameters: story('Тема на `document.documentElement` + `body` (для порталов на body).'),
};

export const Variants: Story<React.ComponentProps<typeof ThemeProvider>> = {
	name: 'Variants: Density, shape and label position',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 420}}
		>
			<StorySection
				title='Плотность'
				description='`density` меняет вертикальный ритм контролов.'
			>
				<ValueCases
					values={[
						{
							value: 'default',
							description: 'Обычная плотность интерфейса.',
						},
						{
							value: 'compact',
							description: 'Плотная компоновка для рабочих панелей.',
						},
						{
							value: 'spacious',
							description: 'Просторная компоновка для больших форм.',
						},
					]}
					render={(density) => (
						<ThemeVariantExample density={density} />
					)}
				/>
			</StorySection>
			<StorySection
				title='Форма контролов'
				description='`shape` задаёт скругление кнопок и полей внутри провайдера.'
			>
				<ValueCases
					values={[
						{
							value: 'default',
							description: 'Обычные радиусы контролов.',
						},
						{
							value: 'pill',
							description: 'Капсульные кнопки и поля для мягкого интерфейса.',
						},
					]}
					render={(shape) => (
						<ThemeVariantExample
							shape={shape}
							density='default'
						/>
					)}
				/>
			</StorySection>
			<StorySection
				title='Положение подписи'
				description='`labelPosition` задаёт позицию подписи поля по умолчанию.'
			>
				<ValueCases
					values={[
						{
							value: 'floating',
							description: 'Встроенная floating-подпись внутри поля.',
						},
						{
							value: 'top',
							description: 'Подпись над полем.',
						},
						{
							value: 'inline',
							description: 'Подпись в строчной компоновке.',
						},
					]}
					render={(labelPosition) => (
						<ThemeVariantExample
							labelPosition={labelPosition}
							density='default'
							shape='default'
						/>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Плотность, форма контролов и положение подписи — все значения с пояснениями.',
	),
};

export const Compositions: Story<React.ComponentProps<typeof ThemeProvider>> = {
	name: 'Compositions: Nested provider',
	render: () => (
		<ThemeProvider initialTheme='light'>
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 420}}
			>
				<Text weight='medium'>
					Внешняя светлая тема
				</Text>
				<Button
					size='sm'
					tone='neutral'
					appearance='outline'
				>
					Кнопка внешней темы
				</Button>
				<ThemeProvider initialTheme='dark'>
					<Box
						variant='outlined'
						border
						style={{padding: 'var(--altum-g-space-3)'}}
					>
						<Flex direction='column' gap='sm'>
							<Text weight='medium'>
								Вложенная тёмная тема
							</Text>
							<TextField
								label='Поле во вложенной теме'
								defaultValue='Значение'
								width='full'
							/>
							<Button size='sm'>
								Действие
							</Button>
						</Flex>
					</Box>
				</ThemeProvider>
			</Flex>
		</ThemeProvider>
	),
	parameters: story('Вложенный `ThemeProvider` переопределяет токены только внутри своей ветки.'),
};
