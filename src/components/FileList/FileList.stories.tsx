import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {FileList, type FileListItemProps} from './FileList';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {Button} from '../Button/Button';
import {UploadZone} from '../UploadZone/UploadZone';
import {EmptyState} from '../EmptyState/EmptyState';
import {demoThumb} from '../../storybook/demoImages';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

const STATUS_ITEMS: FileListItemProps[] = [
	{
		id: '1',
		name: 'contract.pdf',
		size: 245_760,
		status: 'idle',
	},
	{
		id: '2',
		name: 'photo.jpg',
		size: 1_048_576,
		status: 'uploading',
		progress: 62,
	},
	{
		id: '3',
		name: 'report.xlsx',
		size: 89_000,
		status: 'done',
	},
	{
		id: '4',
		name: 'archive.zip',
		size: 5_242_880,
		status: 'error',
		error: 'Превышен лимит 5 MB',
	},
];

export default {
	title: 'altum/Components/FileList',
	component: FileList,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Список загрузок на базе `Item`: статусы, progress, retry / remove.',
	),
} satisfies Meta<typeof FileList>;

export const Playground: Story<Record<string, never>> = {
	name: 'Playground',
	render: function PlaygroundRender() {
		const [items, setItems] = useState(STATUS_ITEMS);

		return (
			<div style={{maxWidth: 480}}>
				<FileList.Root>
					{items.map((item) => (
						<FileList.Item
							key={item.id}
							{...item}
							attachmentSize='sm'
							onRemove={(id) => {
								setItems((prev) => prev.filter((row) => row.id !== id));
							}}
							onRetry={(id) => {
								setItems((prev) => prev.map((row) => (
									row.id === id
										? {
											...row,
											status: 'uploading' as const,
											progress: 0,
											error: undefined,
										}
										: row
								)));
							}}
						/>
					))}
				</FileList.Root>
			</div>
		);
	},
	parameters: story('Строки — `Item` (media / title / actions) + Progress при uploading.'),
};

export const SingleItem: Story<Record<string, never>> = {
	name: 'Edge cases: Single item',
	render: function SingleItemRender() {
		const [progress, setProgress] = useState(35);

		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 480}}
			>
				<FileList.Root>
					<FileList.Item
						id='upload-1'
						name='presentation.pdf'
						size={2_097_152}
						status='uploading'
						progress={progress}
						onRemove={() => window.alert('Удалить')}
					/>
				</FileList.Root>
				<button
					type='button'
					onClick={() => setProgress((value) => Math.min(100, value + 15))}
				>
					+15% прогресса
				</button>
			</Flex>
		);
	},
	parameters: story('Одиночная строка собирается через `FileList.Root` и `FileList.Item`.'),
};

export const Statuses: Story<Record<string, never>> = {
	name: 'Variants: Statuses',
	render: () => (
		<div style={{maxWidth: 480}}>
			<FileList.Root>
				{STATUS_ITEMS.map((item) => (
					<FileList.Item
						key={item.id}
						{...item}
						attachmentSize='sm'
						onRemove={() => {}}
						onRetry={() => {}}
					/>
				))}
			</FileList.Root>
		</div>
	),
	parameters: story('Все статусы: idle, uploading, done, error.'),
};

export const Sizes: Story<Record<string, never>> = {
	name: 'Variants: Sizes',
	render: () => (
		<Flex
			direction='column'
			gap='lg'
			style={{maxWidth: 480}}
		>
			{(['xs', 'sm', 'md'] as const).map((size) => (
				<Flex
					direction='column'
					key={size}
					gap='xs'
				>
					<Text size='sm' color='muted'>
						attachmentSize=
						{size}
					</Text>
					<FileList.Root>
						<FileList.Item
							id={`size-${size}`}
							name='brief.pdf'
							size={128_000}
							status='idle'
							attachmentSize={size}
							onRemove={() => {}}
						/>
					</FileList.Root>
				</Flex>
			))}
		</Flex>
	),
	parameters: story('Размеры строки: xs / sm / md.'),
};

export const Empty: Story<Record<string, never>> = {
	name: 'Edge cases: Empty',
	render: () => (
		<div style={{maxWidth: 480}}>
			<EmptyState
				title='Файлов нет'
				description='Перетащите документы в зону загрузки или выберите с диска.'
			/>
			<FileList.Root>
				{[]}
			</FileList.Root>
		</div>
	),
	parameters: story('Пустой список рядом с EmptyState.'),
};

export const OverflowText: Story<Record<string, never>> = {
	name: 'Edge cases: Overflow text',
	render: () => (
		<div style={{maxWidth: 320}}>
			<FileList.Root>
				<FileList.Item
					id='long'
					name='очень-длинное-имя-договора-поставки-оборудования-и-сопутствующих-услуг-версия-финальная-signed.pdf'
					size={12_582_912}
					status='error'
					error='Имя файла слишком длинное и не помещается в строку метаданных'
					onRemove={() => {}}
					onRetry={() => {}}
				/>
			</FileList.Root>
		</div>
	),
	parameters: story('Длинное имя файла и текст ошибки в узкой колонке.'),
};

const MIXED_ITEMS: FileListItemProps[] = [
	{
		id: 'p1',
		name: 'facade.jpg',
		size: 1_248_000,
		status: 'done',
		previewUrl: demoThumb(1),
	},
	{
		id: 'p2',
		name: 'detail.png',
		size: 890_000,
		status: 'uploading',
		progress: 48,
		previewUrl: demoThumb(2),
	},
	{
		id: 'd1',
		name: 'spec.pdf',
		size: 412_000,
		status: 'done',
	},
	{
		id: 'p3',
		name: 'moodboard.webp',
		size: 2_100_000,
		status: 'error',
		error: 'Превышен лимит',
		previewUrl: demoThumb(3),
	},
	{
		id: 'd2',
		name: 'notes.docx',
		size: 56_000,
		status: 'idle',
	},
];

export const MixedPreview: Story<Record<string, never>> = {
	name: 'Compositions: Mixed preview',
	render: function MixedPreviewRender() {
		const [items, setItems] = useState(MIXED_ITEMS);

		return (
			<div style={{maxWidth: 480}}>
				<FileList.Root>
					{items.map((item) => (
						<FileList.Item
							key={item.id}
							{...item}
							attachmentSize='sm'
							onRemove={(id) => {
								setItems((prev) => prev.filter((row) => row.id !== id));
							}}
							onRetry={(id) => {
								setItems((prev) => prev.map((row) => (
									row.id === id
										? {
											...row,
											status: 'uploading' as const,
											progress: 10,
											error: undefined,
										}
										: row
								)));
							}}
						/>
					))}
				</FileList.Root>
			</div>
		);
	},
	parameters: story('Строки с previewUrl и обычные файлы: миниатюра 40×40, отдельный progress, remove и retry.'),
};

export const UsageExample: Story<Record<string, never>> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [items, setItems] = useState<FileListItemProps[]>(STATUS_ITEMS.slice(0, 2));

		return (
			<Card
				variant='outlined'
				style={{maxWidth: 480}}
			>
				<Card.Header>
					<Text weight='bold'>
						Вложения заявки
					</Text>
				</Card.Header>
				<Card.Body>
					<Flex direction='column' gap='md'>
						<UploadZone
							multiple
							onChangeValue={(files) => {
								const next = Array.from(files).map((file, index) => ({
									id: `${file.name}-${index}`,
									name: file.name,
									size: file.size,
									status: 'idle' as const,
								}));
								setItems((prev) => [...next, ...prev]);
							}}
						>
							Перетащите файлы или нажмите, чтобы выбрать
						</UploadZone>
						<FileList.Root>
							{items.map((item) => (
								<FileList.Item
									key={item.id}
									{...item}
									onRemove={(id) => {
										setItems((prev) => prev.filter((row) => row.id !== id));
									}}
								/>
							))}
						</FileList.Root>
						<Button
							tone='neutral'
							appearance='outline'
							size='sm'
							onClick={() => setItems([])}
						>
							Очистить список
						</Button>
					</Flex>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('UploadZone + FileList внутри карточки заявки.'),
};

export const Interaction: Story<Record<string, never>> = {
	name: 'Interaction',
	render: function InteractionRender() {
		const [items, setItems] = useState(STATUS_ITEMS);

		return (
			<div style={{maxWidth: 480}}>
				<FileList.Root>
					{items.map((item) => (
						<FileList.Item
							key={item.id}
							{...item}
							onRemove={(id) => {
								setItems((prev) => prev.filter((row) => row.id !== id));
							}}
							onRetry={(id) => {
								setItems((prev) => prev.map((row) => (
									row.id === id
										? {
											...row,
											status: 'uploading' as const,
											progress: 10,
											error: undefined,
										}
										: row
								)));
							}}
						/>
					))}
				</FileList.Root>
			</div>
		);
	},
	play: async ({canvasElement}) => {
		const retry = canvasElement.querySelector('button[aria-label="Повторить"]');
		if (retry instanceof HTMLButtonElement) retry.click();
		const remove = canvasElement.querySelector('button[aria-label="Удалить"]');
		if (remove instanceof HTMLButtonElement) remove.click();
	},
	parameters: story('Play: retry ошибки и удаление первой строки.'),
};


export const StandaloneItem: Story<Record<string, never>> = {
	name: 'Variants: Standalone item',
	render: function StandaloneItemRender() {
		const [action, setAction] = useState('none');
		return (
			<Flex
				direction='column'
				gap='sm'
				style={{maxWidth: 480}}
			>
				<FileList.Item
					id='standalone-file'
					data-testid='standalone-file'
					name='standalone.png'
					size={1024}
					status='error'
					error='Ошибка загрузки'
					previewUrl={demoThumb(1)}
					retryLabel='Повторить standalone'
					removeLabel='Удалить standalone'
					onRetry={(id) => setAction(`retry:${id}`)}
					onRemove={(id) => setAction(`remove:${id}`)}
				/>
				<Text size='sm' data-testid='standalone-action'>
					{action}
				</Text>
			</Flex>
		);
	},
	parameters: story('Автономный Item без Root: retry/remove получают собственный id, preview остаётся 40×40.'),
};
