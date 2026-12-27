import type {Meta} from '@storybook/react';
import React, {useState} from 'react';
import {ImageGallery, type ImageGalleryProps} from './ImageGallery';
import {Card} from '../Card/Card';
import {Text} from '../Text/Text';
import {demoGalleryItem, demoImage} from '../../storybook/demoImages';
import {componentParameters, story, Story} from '../../storybook/meta';
import {Flex} from '../Flex';

const DEMO_IMAGES = [
	demoGalleryItem(1, 'Горный пейзаж'),
	demoGalleryItem(2, 'Лесная тропа'),
	demoGalleryItem(3, 'Вид на океан'),
	demoGalleryItem(4, 'Городской горизонт'),
	demoGalleryItem(5, 'Песчаные дюны'),
];

export default {
	title: 'altum/Components/ImageGallery',
	component: ImageGallery,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Галерея изображений: основное фото по центру, стрелки поверх кадра, миниатюры снизу, смена слайда с fade.',
	),
	argTypes: {
		chrome: {
			control: {
				type: 'radio',
				options: ['default', 'none'],
			},
			description: 'default — стрелки, миниатюры, счётчик',
		},
		showNav: {
			control: 'boolean',
		},
		showThumbnails: {
			control: 'boolean',
		},
		showCounter: {
			control: 'boolean',
		},
		enableKeyboard: {
			control: 'boolean',
		},
		defaultIndex: {
			control: 'number',
		},
		onIndexChange: {
			action: 'onIndexChange',
		},
	},
} satisfies Meta<typeof ImageGallery>;

function Gallery({
	images = DEMO_IMAGES,
	...rest
}: Partial<ImageGalleryProps> & {images?: typeof DEMO_IMAGES}) {
	return (
		<ImageGallery
			images={images}
			{...rest}
		/>
	);
}

export const Playground: Story<ImageGalleryProps> = {
	name: 'Playground',
	render: (args) => (
		<Gallery
			chrome={args.chrome}
			showNav={args.showNav}
			showThumbnails={args.showThumbnails}
			showCounter={args.showCounter}
			enableKeyboard={args.enableKeyboard}
		/>
	),
	args: {
		chrome: 'default',
		enableKeyboard: true,
	},
	parameters: story('Дефолтный chrome: кадр, стрелки, миниатюры, счётчик.'),
};

export const Controlled: Story<ImageGalleryProps> = {
	name: 'Compositions: Controlled',
	render: function ControlledRender() {
		const [index, setIndex] = useState(0);

		return (
			<div style={{maxWidth: 720}}>
				<ImageGallery
					images={DEMO_IMAGES}
					index={index}
					onIndexChange={setIndex}
					enableKeyboard
					showThumbnails={false}
				/>
			</div>
		);
	},
	parameters: story('Контролируемый режим через index и onIndexChange.'),
};

export const SingleImage: Story<ImageGalleryProps> = {
	name: 'Edge cases: Single image',
	render: () => <Gallery images={[demoGalleryItem(8, 'Одно фото')]} />,
	parameters: story('Одно изображение — без стрелок и миниатюр.'),
};

export const StringUrls: Story<ImageGalleryProps> = {
	name: 'Variants: String URLs',
	render: () => (
		<ImageGallery
			images={[demoImage(6), demoImage(7)]}
			chrome='none'
		/>
	),
	parameters: story('Массив строк — alt сгенерируется автоматически. `chrome="none"` — только кадр.'),
};

export const Empty: Story<ImageGalleryProps> = {
	name: 'Edge cases: Empty',
	render: () => (
		<div style={{maxWidth: 480}}>
			<ImageGallery images={[]} />
		</div>
	),
	parameters: story('Пустой массив — текст «Нет изображений».'),
};

export const NavOnly: Story<ImageGalleryProps> = {
	name: 'Variants: Nav only',
	render: () => (
		<Gallery
			showThumbnails={false}
			showCounter={false}
		/>
	),
	parameters: story('Только стрелки поверх кадра.'),
};

export const Interaction: Story<ImageGalleryProps> = {
	name: 'Interaction',
	render: () => (
		<div style={{maxWidth: 720}}>
			<Gallery />
		</div>
	),
	play: async ({canvasElement}) => {
		const next = canvasElement.querySelector('button[aria-label="Следующее изображение"]');
		if (!(next instanceof HTMLButtonElement)) {
			throw new Error('Не найдена кнопка следующего кадра');
		}
		next.click();
	},
	parameters: story('Play: клик по стрелке «следующее».'),
};

export const UsageExample: Story<ImageGalleryProps> = {
	name: 'Compositions: Usage example',
	render: () => (
		<Card
			variant='outlined'
			style={{maxWidth: 560}}
		>
			<Card.Header>
				<Text weight='bold'>
					Фото объекта
				</Text>
			</Card.Header>
			<Card.Body>
				<Flex direction='column' gap='sm'>
					<ImageGallery images={DEMO_IMAGES.slice(0, 3)} />
					<Text size='sm' color='secondary'>
						Стрелки поверх кадра, миниатюры снизу.
					</Text>
				</Flex>
			</Card.Body>
		</Card>
	),
	parameters: story('Галерея внутри Card.'),
};
