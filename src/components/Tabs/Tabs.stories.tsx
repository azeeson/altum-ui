import type {Meta} from '@storybook/react';
import {useState} from 'react';
import {Tabs, type TabsItem, type TabsProps} from './Tabs';
import {Text} from '../Text/Text';
import {Card} from '../Card/Card';
import {Button} from '../Button/Button';
import {TextField} from '../TextField/TextField';
import {componentParameters, story, Story} from '../../storybook/meta';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

const PROFILE_ITEMS: TabsItem[] = [
	{
		value: 'profile',
		label: 'Профиль',
	},
	{
		value: 'application',
		label: 'Приложение',
	},
	{
		value: 'notifications',
		label: 'Уведомления',
		badge: 3,
	},
];

function ProfilePanels() {
	return (
		<>
			<Tabs.Panel value='profile'>
				<Text size='md'>
					Контент вкладки профиля
				</Text>
			</Tabs.Panel>
			<Tabs.Panel value='application'>
				<Text size='md'>
					Контент вкладки приложения
				</Text>
			</Tabs.Panel>
			<Tabs.Panel value='notifications'>
				<Text size='md'>
					Контент вкладки уведомлений
				</Text>
			</Tabs.Panel>
		</>
	);
}

const TabExample = ({
	variant,
	orientation,
	value,
	defaultValue,
	onChangeValue,
}: Pick<TabsProps, 'variant' | 'orientation' | 'value' | 'defaultValue' | 'onChangeValue'>) => (
	<Tabs.Root
		value={value}
		defaultValue={defaultValue ?? 'profile'}
		onChangeValue={onChangeValue}
	>
		<Flex direction='column' gap='md'>
			<Tabs
				items={PROFILE_ITEMS}
				variant={variant}
				orientation={orientation}
			/>
			<ProfilePanels />
		</Flex>
	</Tabs.Root>
);

export default {
	title: 'altum/Components/Tabs',
	component: Tabs,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Список вкладок. Панели вкладываются в `Tabs` или стоят рядом внутри `Tabs.Root`.',
	),
	argTypes: {
		variant: {
			control: {type: 'select'},
			options: ['line', 'pill'],
			description: 'line — подчёркивание; pill — segmented-трек',
		},
		orientation: {
			control: {type: 'select'},
			options: ['horizontal', 'vertical'],
		},
		defaultValue: {
			control: 'text',
			description: 'Начальная вкладка. У списка без value и defaultValue берётся первый пункт.',
		},
		onChangeValue: {
			action: 'change',
			description: 'Смена активной вкладки',
		},
	},
} satisfies Meta<typeof Tabs>;

export const Playground: Story<TabsProps> = {
	name: 'Playground',
	render: (args) => <TabExample {...args} />,
	args: {
		variant: 'line',
		orientation: 'horizontal',
		defaultValue: 'profile',
	},
	parameters: story('Используйте панель Controls для настройки.'),
};

export const Variants: Story<TabsProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 640}}
		>
			<StorySection
				title='Вариант'
				description='Вариант задаёт индикатор активной вкладки.'
			>
				<ValueCases
					values={[
						{
							value: 'line',
							description: 'Подчёркивание активной вкладки — классическая навигация.',
						},
						{
							value: 'pill',
							description: 'Сегментированный трек с капсульной подложкой.',
						},
					]}
					render={(variant) => (
						<TabExample variant={variant} />
					)}
				/>
			</StorySection>
			<StorySection
				title='Ориентация'
				description='Горизонтальный список — навигация по разделам; вертикальный — боковой список.'
			>
				<ValueCases
					values={[
						{
							value: 'horizontal',
							description: 'Вкладки в строку.',
						},
						{
							value: 'vertical',
							description: 'Вкладки в колонку рядом с панелью.',
						},
					]}
					render={(orientation) => (
						<TabExample orientation={orientation} />
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Все варианты `line` / `pill` и обе ориентации Tabs с описанием.',
	),
};

export const Vertical: Story<TabsProps> = {
	name: 'Variants: Vertical',
	render: function VerticalRender() {
		return (
			<Tabs.Root defaultValue='profile'>
				<div style={{
					display: 'flex',
					alignItems: 'flex-start',
					gap: 'var(--altum-g-space-4)',
					maxWidth: 480,
				}}
				>
					<Tabs
						items={PROFILE_ITEMS}
						orientation='vertical'
					/>
					<ProfilePanels />
				</div>
			</Tabs.Root>
		);
	},
	parameters: story('Вертикальный список. Панели ставит вызывающий код, не сам `Tabs`.'),
};

export const DisabledTab: Story<TabsProps> = {
	name: 'Edge cases: Disabled tab',
	render: function DisabledTabRender() {
		return (
			<Tabs.Root defaultValue='profile'>
				<Flex direction='column' gap='md'>
					<Tabs
						items={[
							{
								value: 'profile',
								label: 'Профиль',
							},
							{
								value: 'billing',
								label: 'Оплата',
								disabled: true,
							},
							{
								value: 'team',
								label: 'Команда',
							},
						]}
					/>
					<Tabs.Panel value='profile'>
						<Text size='sm'>
							Доступный раздел
						</Text>
					</Tabs.Panel>
					<Tabs.Panel value='billing'>
						<Text size='sm'>
							Недоступно
						</Text>
					</Tabs.Panel>
					<Tabs.Panel value='team'>
						<Text size='sm'>
							Участники
						</Text>
					</Tabs.Panel>
				</Flex>
			</Tabs.Root>
		);
	},
	parameters: story('Вкладка с `disabled` не выбирается.'),
};

export const BadgeDot: Story<TabsProps> = {
	name: 'Variants: Badge dot',
	render: function BadgeDotRender() {
		return (
			<Tabs.Root defaultValue='inbox'>
				<Flex direction='column' gap='md'>
					<Tabs
						items={[
							{
								value: 'inbox',
								label: 'Входящие',
								badgeDot: true,
							},
							{
								value: 'sent',
								label: 'Отправленные',
								badge: 12,
							},
						]}
					/>
					<Tabs.Panel value='inbox'>
						<Text size='sm'>
							Новые письма
						</Text>
					</Tabs.Panel>
					<Tabs.Panel value='sent'>
						<Text size='sm'>
							Исходящие
						</Text>
					</Tabs.Panel>
				</Flex>
			</Tabs.Root>
		);
	},
	parameters: story('`badgeDot` и `badge` на пункте списка.'),
};

export const OverflowTabs: Story<TabsProps> = {
	name: 'Edge cases: Overflow tabs',
	render: function OverflowTabsRender() {
		return (
			<Tabs.Root defaultValue='0'>
				<div style={{maxWidth: 280}}>
					<Flex direction='column' gap='md'>
						<Tabs
							items={[
								'Обзор',
								'Настройки безопасности',
								'Интеграции и API',
								'Журнал аудита',
								'Биллинг',
							].map((label, index) => ({
								value: String(index),
								label,
							}))}
						/>
						<Tabs.Panel value='0'>
							<Text size='sm'>
								Первая вкладка
							</Text>
						</Tabs.Panel>
					</Flex>
				</div>
			</Tabs.Root>
		);
	},
	parameters: story('Длинные подписи в узком контейнере — горизонтальный скролл списка.'),
};

export const Interaction: Story<TabsProps> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [value, setValue] = useState('profile');
		return (
			<Tabs.Root value={value} onChangeValue={setValue}>
				<Flex direction='column' gap='md'>
					<Tabs
						items={[
							{
								value: 'profile',
								label: 'Профиль',
							},
							{
								value: 'app',
								label: 'Приложение',
							},
						]}
					/>
					<Tabs.Panel value='profile'>
						<Text size='sm'>
							Профиль
						</Text>
					</Tabs.Panel>
					<Tabs.Panel value='app'>
						<Text size='sm'>
							Приложение
						</Text>
					</Tabs.Panel>
				</Flex>
			</Tabs.Root>
		);
	},
	play: async ({canvasElement}) => {
		const app = Array.from(canvasElement.querySelectorAll('[role="tab"]'))
			.find((tab) => tab.textContent?.includes('Приложение')) as HTMLButtonElement | undefined;
		app?.click();
		app?.focus();
	},
	parameters: story('Play выбирает вкладку «Приложение» и ставит фокус.'),
};

export const UsageExample: Story<TabsProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [tab, setTab] = useState('profile');
		return (
			<Card
				style={{maxWidth: 420}}
			>
				<Card.Header>
					<Text weight='bold'>
						Настройки аккаунта
					</Text>
				</Card.Header>
				<Card.Body>
					<Tabs.Root value={tab} onChangeValue={setTab}>
						<Flex direction='column' gap='md'>
							<Tabs
								variant='pill'
								items={[
									{
										value: 'profile',
										label: 'Профиль',
									},
									{
										value: 'notify',
										label: 'Уведомления',
									},
								]}
							/>
							<Tabs.Panel value='profile'>
								<Flex direction='column' gap='sm'>
									<TextField
										label='Имя'
										defaultValue='Алексей'
									/>
									<Flex
										align='center'
										width='auto'
										gap='sm'
									>
										<Button size='sm'>
											Сохранить
										</Button>
										<Button
											size='sm'
											tone='neutral'
											appearance='ghost'
										>
											Отмена
										</Button>
									</Flex>
								</Flex>
							</Tabs.Panel>
							<Tabs.Panel value='notify'>
								<Text size='sm'>
									Каналы уведомлений настраиваются отдельно.
								</Text>
							</Tabs.Panel>
						</Flex>
					</Tabs.Root>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Вкладки pill внутри карточки с полем и кнопками.'),
};
