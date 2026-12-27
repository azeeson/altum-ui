import type {Meta} from '@storybook/react';
import {useState} from 'react';
import {Header, type HeaderProps} from './Header';
import {Tabs} from '../Tabs/Tabs';
import {Text} from '../Text/Text';
import {Button} from '../Button/Button';
import {Layout} from '../Layout/Layout';
import {componentParameters, story, Story} from '../../storybook/meta';
import {StoryCase, StoryCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

const ITEMS = [
	{
		value: 'profile',
		label: 'Профиль',
	},
	{
		value: 'app',
		label: 'Приложение',
	},
	{
		value: 'notifications',
		label: 'Уведомления',
	},
];

const MANY_ITEMS = Array.from({length: 8}, (_, index) => ({
	value: `tab-${index + 1}`,
	label: `Раздел ${index + 1}`,
}));

export default {
	title: 'altum/Components/Header',
	component: Header,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Шапка страницы: `Title`, подзаголовок и вкладки `line` в одной колонке.',
	),
} satisfies Meta<typeof Header>;

export const Playground: Story<HeaderProps> = {
	name: 'Playground',
	render: function PlaygroundRender() {
		const [value, setValue] = useState('profile');
		return (
			<Tabs.Root value={value} onChangeValue={setValue}>
				<Flex direction='column' gap='md'>
					<Header>
						<Header.Title>
							Настройки
						</Header.Title>
						<Header.Subtitle>
							Профиль и доступ
						</Header.Subtitle>
						<Header.Tabs items={ITEMS} />
					</Header>
					<Tabs.Panel value='profile'>
						<Text size='sm'>
							Имя, почта и язык интерфейса.
						</Text>
					</Tabs.Panel>
					<Tabs.Panel value='app'>
						<Text size='sm'>
							Тема и плотность интерфейса.
						</Text>
					</Tabs.Panel>
					<Tabs.Panel value='notifications'>
						<Text size='sm'>
							Почта и пуши.
						</Text>
					</Tabs.Panel>
				</Flex>
			</Tabs.Root>
		);
	},
	parameters: story('Заголовок, подзаголовок и вкладки. Панели снаружи, через `Tabs.Root`.'),
};

export const Variants: Story<HeaderProps> = {
	name: 'Variants: Title, subtitle and tabs',
	render: () => (
		<StoryCases
			columns={1}
			style={{maxWidth: 480}}
		>
			<StoryCase
				title='Только заголовок'
				description='Минимальная шапка без подзаголовка и вкладок.'
			>
				<Header>
					<Header.Title>
						Только заголовок
					</Header.Title>
				</Header>
			</StoryCase>
			<StoryCase
				title='Заголовок + подзаголовок'
				description='Добавляет поясняющую строку под заголовком.'
			>
				<Header>
					<Header.Title>
						Настройки
					</Header.Title>
					<Header.Subtitle>
						Профиль и доступ
					</Header.Subtitle>
				</Header>
			</StoryCase>
			<StoryCase
				title='Заголовок + подзаголовок + вкладки'
				description='Полная шапка страницы с навигацией по разделам.'
			>
				<Tabs.Root defaultValue='profile'>
					<Header>
						<Header.Title>
							Настройки
						</Header.Title>
						<Header.Subtitle>
							Профиль и доступ
						</Header.Subtitle>
						<Header.Tabs items={ITEMS} />
					</Header>
				</Tabs.Root>
			</StoryCase>
		</StoryCases>
	),
	parameters: story('Заголовок, заголовок с подзаголовком и полный вариант с вкладками.'),
};

export const Compositions: Story<HeaderProps> = {
	name: 'Compositions: In Layout',
	render: () => (
		<div style={{
			maxWidth: 520,
			height: 340,
			border: '1px solid var(--altum-color-input-border)',
			borderRadius: 'var(--altum-g-radius)',
			overflow: 'hidden',
		}}
		>
			<Tabs.Root defaultValue='profile'>
				<Layout padding='md' gap='md'>
					<Layout.Header sticky variant='primary'>
						<Header>
							<Header.Title>
								Настройки
							</Header.Title>
							<Header.Subtitle>
								Профиль и доступ
							</Header.Subtitle>
							<Header.Tabs items={ITEMS} />
						</Header>
					</Layout.Header>
					<Layout.Content>
						<Flex direction='column' gap='md'>
							<Tabs.Panel value='profile'>
								<Text size='sm'>
									Имя, почта и язык интерфейса.
								</Text>
							</Tabs.Panel>
							<Tabs.Panel value='app'>
								<Text size='sm'>
									Тема и плотность интерфейса.
								</Text>
							</Tabs.Panel>
							<Tabs.Panel value='notifications'>
								<Text size='sm'>
									Почта и пуши.
								</Text>
							</Tabs.Panel>
						</Flex>
					</Layout.Content>
					<Layout.Footer
						sticky
						variant='primary'
						align='between'
					>
						<Text size='xs' color='muted'>
							Изменения применяются после сохранения
						</Text>
						<Button size='sm'>
							Сохранить
						</Button>
					</Layout.Footer>
				</Layout>
			</Tabs.Root>
		</div>
	),
	parameters: story('`Header` внутри `Layout.Header` с липкой шапкой, вкладками и футером.'),
};

export const EdgeCases: Story<HeaderProps> = {
	name: 'Edge cases: Long title and many tabs',
	render: () => (
		<div style={{maxWidth: 300}}>
			<Tabs.Root defaultValue='tab-1'>
				<Header>
					<Header.Title>
						Очень длинный заголовок страницы настроек рабочего пространства
					</Header.Title>
					<Header.Subtitle>
						Длинное описание, которое должно переноситься, а не ломать колонку шапки.
					</Header.Subtitle>
					<Header.Tabs items={MANY_ITEMS} />
				</Header>
			</Tabs.Root>
		</div>
	),
	parameters: story('Узкая колонка: длинный заголовок, подзаголовок и много вкладок.'),
};
