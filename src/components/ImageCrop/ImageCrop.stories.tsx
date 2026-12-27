import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {ImageCrop, ImageCropProps, ImageCropResult} from './ImageCrop';
import {UploadZone} from '../UploadZone/UploadZone';
import {Avatar} from '../Avatar/Avatar';
import {Button} from '../Button/Button';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {demoImage} from '../../storybook/demoImages';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

export default {
	title: 'altum/Components/ImageCrop',
	component: ImageCrop,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Обрезка изображения в lightbox: круг/квадрат, pan и масштаб за уголки рамки кадрирования. Обычно открывается после UploadZone.',
	),
	argTypes: {
		shape: {
			control: {
				type: 'select',
				options: ['circle', 'square'],
			},
			description: 'Форма рамки обрезки',
		},
		title: {
			control: 'text',
		},
		confirmLabel: {
			control: 'text',
		},
		cancelLabel: {
			control: 'text',
		},
		cropSize: {
			control: 'number',
			description: 'Размер рамки на экране (px)',
		},
		outputSize: {
			control: 'number',
			description: 'Размер выходного файла (px)',
		},
		onOpenChange: {
			action: 'onOpenChange',
		},
		onCrop: {
			action: 'onCrop',
		},
	},
} satisfies Meta<typeof ImageCrop>;

export const Playground: Story<ImageCropProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [open, setOpen] = useState(false);
		const [preview, setPreview] = useState<string | null>(null);
		return (
			<Flex
				direction='column'
				gap='md'
				style={{maxWidth: 360}}
			>
				<Button
					
					size='sm'
					onClick={() => setOpen(true)}
				>
					Обрезать демо-фото
				</Button>
				{preview && (
					<Avatar src={preview} size={64} />
				)}
				<ImageCrop
					{...args}
					open={open}
					src={demoImage(1)}
					onOpenChange={setOpen}
					onCrop={(result: ImageCropResult) => setPreview(result.dataUrl)}
				/>
			</Flex>
		);
	},
	args: {
		shape: 'circle',
		title: 'Фото профиля',
		cropSize: 280,
		outputSize: 512,
	},
	parameters: story('Открывает ImageCrop с локальным `src` без UploadZone.'),
};

export const WithUploadZone: Story<ImageCropProps> = {
	name: 'Compositions: With UploadZone',
	render: function WithUploadZoneRender(args) {
		const [file, setFile] = useState<File | null>(null);
		const [open, setOpen] = useState(false);
		const [preview, setPreview] = useState<string | null>(null);

		return (
			<div style={{
				display: 'flex',
				flexDirection: 'column',
				gap: 'var(--altum-g-space-4)',
				maxWidth: 360
			}}
			>
				<UploadZone
					multiple={false}
					onChangeValue={(files) => {
						const next = files[0];
						if (!next?.type.startsWith('image/')) return;
						setFile(next);
						setOpen(true);
					}}
				/>

				{preview && (
					<div style={{
						display: 'flex',
						alignItems: 'center',
						gap: 'var(--altum-g-space-3)'
					}}
					>
						<Avatar src={preview} size={64} />
						<Button
							tone='neutral'
							appearance='outline'
							size='sm'
							onClick={() => {
								setPreview(null);
								setFile(null);
							}}
						>
							Сбросить
						</Button>
					</div>
				)}

				<ImageCrop
					{...args}
					open={open}
					file={file}
					onOpenChange={setOpen}
					onCrop={(result: ImageCropResult) => {
						setPreview(result.dataUrl);
					}}
				/>
			</div>
		);
	},
	args: {
		shape: 'circle',
		title: 'Фото профиля',
	},
	parameters: story('Выберите изображение в UploadZone — откроется ImageCrop.'),
};

export const Square: Story<ImageCropProps> = {
	name: 'Variants: Square',
	render: function SquareRender() {
		const [file, setFile] = useState<File | null>(null);
		const [open, setOpen] = useState(false);
		const [preview, setPreview] = useState<string | null>(null);

		return (
			<div style={{
				display: 'flex',
				flexDirection: 'column',
				gap: 'var(--altum-g-space-4)',
				maxWidth: 360
			}}
			>
				<UploadZone
					multiple={false}
					onChangeValue={(files) => {
						const next = files[0];
						if (!next?.type.startsWith('image/')) return;
						setFile(next);
						setOpen(true);
					}}
				>
					{(openDialog) => (
						<Button
							type='button'
							tone='neutral'
							appearance='outline'
							onClick={openDialog}
						>
							Загрузить обложку
						</Button>
					)}
				</UploadZone>

				{preview && (
					<img
						src={preview}
						alt='Обложка'
						style={{
							width: 160,
							height: 160,
							objectFit: 'cover',
							borderRadius: 'var(--altum-g-radius)',
							border: '1px solid var(--altum-color-border)',
						}}
					/>
				)}

				<ImageCrop
					open={open}
					file={file}
					shape='square'
					title='Обложка'
					onOpenChange={setOpen}
					onCrop={(result) => setPreview(result.dataUrl)}
				/>
			</div>
		);
	},
	parameters: story('Квадратная рамка обрезки.'),
};

export const LoadError: Story<ImageCropProps> = {
	name: 'Edge cases: Load error',
	render: function ErrorRender() {
		const [open, setOpen] = useState(false);
		return (
			<Flex direction='column' gap='sm'>
				<Button
					tone='neutral'
					appearance='outline'
					size='sm'
					onClick={() => setOpen(true)}
				>
					Открыть с битым src
				</Button>
				<ImageCrop
					open={open}
					onOpenChange={setOpen}
					src='/images/missing-file.jpeg'
					title='Ошибка загрузки'
				/>
			</Flex>
		);
	},
	parameters: story('Состояние ошибки, если изображение не загрузилось.'),
};

export const Interaction: Story<ImageCropProps> = {
	name: 'Interaction',
	render: Playground.render,
	args: {
		shape: 'circle',
		title: 'Фото профиля',
	},
	play: async ({canvasElement}) => {
		const button = canvasElement.querySelector('button');
		if (!(button instanceof HTMLButtonElement)) {
			throw new Error('Не найдена кнопка открытия ImageCrop');
		}
		button.click();
	},
	parameters: story('Play: открывает диалог обрезки с демо-фото.'),
};

export const UsageExample: Story<ImageCropProps> = {
	name: 'Compositions: Usage example',
	render: function UsageExampleRender() {
		const [open, setOpen] = useState(false);
		const [preview, setPreview] = useState<string | null>(null);
		return (
			<Card
				variant='outlined'
				style={{maxWidth: 360}}
			>
				<Card.Header>
					<Text weight='bold'>
						Профиль
					</Text>
				</Card.Header>
				<Card.Body>
					<Flex
						width='auto'
						gap='md'
						align='center'
					>
						<Avatar
							src={preview ?? undefined}
							name='Анна Иванова'
							size={64}
						/>
						<Flex direction='column' gap='xs'>
							<Text size='sm'>
								Фото профиля
							</Text>
							<Button
								size='sm'
								tone='neutral'
								appearance='outline'
								onClick={() => setOpen(true)}
							>
								Изменить
							</Button>
						</Flex>
					</Flex>
					<ImageCrop
						open={open}
						onOpenChange={setOpen}
						src={demoImage(2)}
						shape='circle'
						title='Фото профиля'
						onCrop={(result) => setPreview(result.dataUrl)}
					/>
				</Card.Body>
			</Card>
		);
	},
	parameters: story('Avatar + ImageCrop как смена фото профиля.'),
};
