import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {LocaleProvider} from './LocaleProvider';
import {useLocale} from '../../locales/localeContext';
import type {LocaleCode} from './LocaleProvider';
import {Button} from '../Button/Button';
import {Pagination} from '../Pagination/Pagination';
import {Text} from '../Text/Text';
import {componentParameters, story, Story} from '../../storybook/meta';
import {commonRu as ru_common} from '../../locales/domains/common';
import {paginationRu as ru_pagination} from '../../locales/domains/data';
import {Flex} from '../Flex';

const localeFallback = {
	common: ru_common,
	pagination: ru_pagination,
};




export default {
	title: 'altum/Utilities/LocaleProvider',
	component: LocaleProvider,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Провайдер локали и встроенных строк библиотеки (`t`, `messages`).',
	),
	argTypes: {
		locale: {
			control: {
				type: 'select',
				options: ['ru', 'en']
			},
		},
	},
} satisfies Meta<typeof LocaleProvider>;

function LocaleDemo() {
	const {locale, t} = useLocale(localeFallback);
	const [page, setPage] = useState(1);
	return (
		<Flex direction='column' gap='md'>
			<Text size='sm'>
				locale:
				{' '}
				<strong>
					{locale}
				</strong>
			</Text>
			<Text size='sm'>
				t(common.close):
				{' '}
				{t('common.close')}
			</Text>
			<Text size='sm'>
				t(pagination.summary):
				{' '}
				{t('pagination.summary', {
					start: 1,
					end: 10,
					total: 48,
				})}
			</Text>
			<Pagination
				page={page}
				totalPages={5}
				onPageChange={setPage}
			>
				<Pagination.Summary totalItems={48} pageSize={10} />
				<Pagination.Controls />
			</Pagination>
		</Flex>
	);
}

export const Playground: Story<React.ComponentProps<typeof LocaleProvider>> = {
	name: 'Playground',
	render: (args) => (
		<LocaleProvider {...args}>
			<LocaleDemo />
		</LocaleProvider>
	),
	args: {
		locale: 'ru',
	},
	parameters: story('Панель Controls: locale ru / en.'),
};

export const Locales: Story<React.ComponentProps<typeof LocaleProvider>> = {
	name: 'Variants: Locales',
	render: function LocalesRender() {
		const [locale, setLocale] = useState<LocaleCode>('ru');
		return (
			<Flex direction='column' gap='md'>
				<Flex
					align='center'
					width='auto'
					gap='sm'
				>
					{(['ru', 'en'] as LocaleCode[]).map((code) => (
						<Button
							key={code}
							tone={locale === code ? 'brand' : 'neutral'}
							appearance={locale === code ? 'solid' : 'outline'}
							size='sm'
							onClick={() => setLocale(code)}
						>
							{code}
						</Button>
					))}
				</Flex>
				<LocaleProvider locale={locale}>
					<LocaleDemo />
				</LocaleProvider>
			</Flex>
		);
	},
	parameters: story('Переключение ru ↔ en на одних и тех же строках.'),
};

export const MessageOverride: Story<React.ComponentProps<typeof LocaleProvider>> = {
	name: 'Compositions: Message override',
	render: () => (
		<LocaleProvider
			locale='ru'
			messages={{common: {close: 'Закрыть окно'}}}
		>
			<LocaleDemo />
		</LocaleProvider>
	),
	parameters: story('Частичный override словаря через `messages`.'),
};

export const Compositions: Story<React.ComponentProps<typeof LocaleProvider>> = {
	name: 'Compositions: With Pagination and Button',
	render: function CompositionsRender() {
		const [page, setPage] = useState(1);
		return (
			<LocaleProvider locale='en'>
				<Flex
					direction='column'
					gap='md'
					style={{maxWidth: 360}}
				>
					<Text size='sm'>
						Встроенные строки кнопки и пагинации берутся из LocaleProvider.
					</Text>
					<Button size='sm'>
						Continue
					</Button>
					<Pagination
						page={page}
						totalPages={5}
						onPageChange={setPage}
					>
						<Pagination.Summary totalItems={48} pageSize={10} />
						<Pagination.Controls />
					</Pagination>
				</Flex>
			</LocaleProvider>
		);
	},
	parameters: story('LocaleProvider + Button + Pagination: переведённые подписи и управляемая страница.'),
};

export const EdgeCases: Story<React.ComponentProps<typeof LocaleProvider>> = {
	name: 'Edge cases: Long translations',
	render: () => (
		<LocaleProvider
			locale='ru'
			messages={{
				common: {
					close: 'Закрыть окно настроек без сохранения изменений',
				},
				pagination: {
					summary: 'Показано {start}–{end} из {total} записей с учётом фильтров',
				},
			}}
		>
			<LocaleDemo />
		</LocaleProvider>
	),
	parameters: story('Длинные переводы не ломают кнопки и строку пагинации.'),
};
