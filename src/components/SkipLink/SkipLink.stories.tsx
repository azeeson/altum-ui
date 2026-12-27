import type {Meta} from '@storybook/react';
import React from 'react';
import {SkipLink, SkipLinkProps} from './SkipLink';
import {Text} from '../Text/Text';
import {Layout} from '../Layout/Layout';
import {componentParameters, story, Story} from '../../storybook/meta';

export default {
	title: 'altum/Utilities/SkipLink',
	component: SkipLink,
	tags: ['autodocs'],
	parameters: componentParameters(
		'«Перейти к содержимому» — появляется при фокусе (a11y-база).',
	),
} satisfies Meta<typeof SkipLink>;

export const Playground: Story<SkipLinkProps> = {
	name: 'Playground',
	render: () => (
		<div>
			<SkipLink href='#skip-main'>
				К основному содержимому
			</SkipLink>
			<header style={{
				padding: 'var(--altum-g-space-4)',
				borderBottom: '1px solid var(--altum-color-input-border)'
			}}
			>
				<Text size='md' weight='medium'>
					Шапка приложения
				</Text>
				<Text size='sm' color='secondary'>
					Нажмите Tab — skip-link появится вверху экрана.
				</Text>
			</header>
			<main
				id='skip-main'
				tabIndex={-1}
				style={{
					padding: 'var(--altum-g-space-6)',
					outline: 'none',
				}}
			>
				<Text size='md'>
					Основной контент страницы. Фокус переходит сюда по ссылке.
				</Text>
			</main>
		</div>
	),
	parameters: story('Ссылка видна только при фокусе (Tab с начала страницы).'),
};

export const WithCustomTarget: Story<SkipLinkProps> = {
	name: 'Variants: With custom target',
	render: () => (
		<div>
			<SkipLink href='#settings-panel'>
				К настройкам
			</SkipLink>
			<nav style={{
				padding: 'var(--altum-g-space-4)',
				borderBottom: '1px solid var(--altum-color-input-border)',
			}}
			>
				<Text size='sm'>
					Навигация приложения
				</Text>
			</nav>
			<section
				id='settings-panel'
				tabIndex={-1}
				style={{
					padding: 'var(--altum-g-space-6)',
					outline: 'none',
				}}
			>
				<Text size='md'>
					Панель настроек — фокус переходит сюда по skip-link.
				</Text>
			</section>
		</div>
	),
	parameters: story('Кастомный href и текст ссылки.'),
};

export const Compositions: Story<SkipLinkProps> = {
	name: 'Compositions: In Layout',
	render: () => (
		<div style={{
			position: 'relative',
			height: 320,
			maxWidth: 520,
			overflow: 'hidden',
			border: '1px solid var(--altum-color-input-border)',
			borderRadius: 'var(--altum-g-radius)',
		}}
		>
			<SkipLink href='#skip-layout-main'>
				К основному содержимому
			</SkipLink>
			<Layout padding='md' gap='md'>
				<Layout.Header sticky variant='primary'>
					<Text weight='bold'>
						Шапка приложения
					</Text>
				</Layout.Header>
				<Layout.Content>
					<section
						id='skip-layout-main'
						tabIndex={-1}
						style={{outline: 'none'}}
					>
						<Text size='sm'>
							Основной контент внутри `Layout`. Skip-link переводит сюда фокус.
						</Text>
					</section>
				</Layout.Content>
			</Layout>
		</div>
	),
	parameters: story('Skip-link в оболочке `Layout` с липкой шапкой.'),
};

export const EdgeCases: Story<SkipLinkProps> = {
	name: 'Edge cases: Long label',
	render: () => (
		<div style={{
			position: 'relative',
			minHeight: 160,
			border: '1px solid var(--altum-color-input-border)',
			borderRadius: 'var(--altum-g-radius)',
		}}
		>
			<SkipLink href='#skip-long-target'>
				Перейти сразу к основной рабочей области с таблицей и фильтрами
			</SkipLink>
			<main
				id='skip-long-target'
				tabIndex={-1}
				style={{
					padding: 'var(--altum-g-space-4)',
					outline: 'none',
				}}
			>
				<Text size='sm'>
					Длинная подпись skip-link появляется при фокусе и не выходит за край экрана.
				</Text>
			</main>
		</div>
	),
	play: async ({canvasElement}) => {
		const link = canvasElement.querySelector('a');
		link?.focus();
	},
	parameters: story('Длинная подпись ссылки; Play переводит на неё фокус.'),
};
