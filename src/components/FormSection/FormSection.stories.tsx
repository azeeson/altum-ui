import type {Meta} from '@storybook/react';
import React, {useId, useState} from 'react';
import {FormSection} from './FormSection';
import type {FormSectionProps} from './FormSection.types';
import {Select} from '../Select/Select';
import {Switch} from '../Switch/Switch';
import {SegmentedControl} from '../SegmentedControl/SegmentedControl';
import {TextField} from '../TextField/TextField';
import {Button} from '../Button/Button';
import {Modal} from '../Modal/Modal';
import {Sheet} from '../Sheet/Sheet';
import {ColorSwatchGroup} from '../ColorSwatchGroup/ColorSwatchGroup';
import {IconBell} from '../../icons/icons/IconBell';
import {componentParameters, story, Story} from '../../storybook/meta';
import {StorySection, ValueCases} from '../../storybook/showcase';
import {Flex} from '../Flex';

const STACKED_COLORS = [
	'var(--altum-color-status-error)',
	'var(--altum-color-status-warning)',
	'var(--altum-color-status-success)',
	'var(--altum-color-status-info)',
	'var(--altum-color-brand)',
	'var(--altum-color-chart-4)',
	'var(--altum-color-chart-5)',
];

export default {
	title: 'altum/Components/FormSection',
	component: FormSection,
	tags: ['autodocs'],
	parameters: componentParameters(
		'Секция настроек: `FormSection.Group` / `Group.Row` / `Group.Action`. '
		+ '`variant`, `divided` и `flush` (только plain) на корне — `data-*` для слотов.',
	),
	argTypes: {
		title: {control: 'text'},
		description: {control: 'text'},
		footer: {control: 'text'},
		variant: {
			control: {
				type: 'select',
				options: ['plain', 'card']
			},
		},
		divided: {control: 'boolean'},
		flush: {control: 'boolean'},
	},
} satisfies Meta<typeof FormSection>;

export const Playground: Story<FormSectionProps> = {
	name: 'Playground',
	render: function PlaygroundRender(args) {
		const [push, setPush] = useState(true);
		const [mail, setMail] = useState(false);
		return (
			<div style={{maxWidth: 420}}>
				<FormSection
					{...args}
					title={args.title ?? 'Уведомления'}
					description={args.description ?? 'Каналы доставки и приоритет.'}
					footer={args.footer ?? 'Часовой пояс влияет на время доставки.'}
				>
					<FormSection.Group>
						<FormSection.Group.Row label='Пуш'>
							<Switch
								checked={push}
								onChangeValue={setPush}
								aria-label='Пуш'
							/>
						</FormSection.Group.Row>
						<FormSection.Group.Row label='Эл. почта'>
							<Switch
								checked={mail}
								onChangeValue={setMail}
								aria-label='Эл. почта'
							/>
						</FormSection.Group.Row>
					</FormSection.Group>
					<FormSection.Group>
						<FormSection.Group.Action
							title='Электронная почта'
							status='Не подтверждена'
							tone='warning'
							onClick={() => {}}
						/>
					</FormSection.Group>
				</FormSection>
			</div>
		);
	},
	args: {
		variant: 'plain',
		divided: true,
		flush: false,
		title: 'Уведомления',
		description: 'Каналы доставки и приоритет.',
		footer: 'Часовой пояс влияет на время доставки.',
	},
	parameters: story('Секция с группой строк и футером.'),
};

export const Variants: Story<FormSectionProps> = {
	name: 'Variants: All variants',
	render: () => (
		<Flex
			direction='column'
			gap='xl'
			style={{maxWidth: 640}}
		>
			<StorySection
				title='Поверхность'
				description='`variant` определяет chrome секции: прозрачный plain или elevated-карточка.'
			>
				<ValueCases
					values={[
						{
							value: 'plain',
							description: 'Прозрачная секция без собственного chrome.',
						},
						{
							value: 'card',
							description: 'Elevated-карточка вокруг группы настроек.',
						},
					]}
					render={(variant) => (
						<FormSection
							variant={variant}
							divided
							title={`variant="${variant}"`}
							description='Заголовок и описание секции.'
						>
							<FormSection.Group>
								<FormSection.Group.Row label='Пуш'>
									<Switch
										defaultChecked
										aria-label='Пуш'
									/>
								</FormSection.Group.Row>
							</FormSection.Group>
						</FormSection>
					)}
				/>
			</StorySection>
			<StorySection
				title='Разделители'
				description='`divided` включает тонкие разделители между прямыми детьми группы.'
			>
				<ValueCases
					values={[
						{
							value: 'false',
							description: 'Без разделителей — строки разделяются только отступами.',
						},
						{
							value: 'true',
							description: 'С разделителями — каждая строка отделена hairline.',
						},
					]}
					render={(divided) => (
						<FormSection
							variant='plain'
							divided={divided === 'true'}
							title={`divided=${divided}`}
						>
							<FormSection.Group>
								<FormSection.Group.Row label='Пуш'>
									<Switch
										defaultChecked
										aria-label='Пуш'
									/>
								</FormSection.Group.Row>
								<FormSection.Group.Row label='Эл. почта'>
									<Switch
										aria-label='Эл. почта'
									/>
								</FormSection.Group.Row>
							</FormSection.Group>
						</FormSection>
					)}
				/>
			</StorySection>
			<StorySection
				title='Оптический выступ'
				description='`bleed` выносит группу к краям секции, сохраняя одну ось с заголовком.'
			>
				<ValueCases
					values={[
						{
							value: 'none',
							description: 'Без выступа — группа внутри контейнера секции.',
						},
						{
							value: 'sm',
							description: 'Малый оптический выступ для плотных панелей.',
						},
						{
							value: 'md',
							description: 'Средний выступ — стандартная плотная компоновка.',
						},
						{
							value: 'lg',
							description: 'Большой выступ для широких страниц настроек.',
						},
					]}
					render={(bleed) => (
						<FormSection
							variant='plain'
							divided
							bleed={bleed}
							title={`bleed="${bleed}"`}
						>
							<FormSection.Group>
								<FormSection.Group.Row label='Уведомления'>
									<Switch
										defaultChecked
										aria-label='Уведомления'
									/>
								</FormSection.Group.Row>
							</FormSection.Group>
						</FormSection>
					)}
				/>
			</StorySection>
		</Flex>
	),
	parameters: story(
		'Поверхности, разделители и оптический bleed FormSection с пояснениями.',
	),
};

export const RowsAndActions: Story<FormSectionProps> = {
	name: 'Compositions: Rows and actions',
	render: function RowsAndActionsRender() {
		const id = useId();
		const [on, setOn] = useState(true);
		const [mode, setMode] = useState('day');
		const [lang, setLang] = useState('ru');
		const [open, setOpen] = useState(true);
		return (
			<div style={{maxWidth: 420}}>
				<FormSection
					divided
					variant='card'
					title='Настройки'
				>
					<FormSection.Group>
						<FormSection.Group.Row
							label='Пуш-уведомления'
							hint='Только важные события'
							htmlFor={id}
						>
							<Switch
								id={id}
								checked={on}
								onChangeValue={setOn}
							/>
						</FormSection.Group.Row>
						<FormSection.Group.Row label='Режим'>
							<SegmentedControl
								size='sm'
								value={mode}
								onChangeValue={setMode}
								options={[
									{
										label: 'День',
										value: 'day'
									},
									{
										label: 'Ночь',
										value: 'night'
									},
								]}
							/>
						</FormSection.Group.Row>
						<FormSection.Group.Row label='Язык'>
							<Select
								size='sm'
								width='md'
								value={lang}
								onChangeValue={(next) => setLang(String(next))}
								options={[
									{
										label: 'Русский',
										value: 'ru'
									},
									{
										label: 'English',
										value: 'en'
									},
								]}
							/>
						</FormSection.Group.Row>
						<FormSection.Group.Row label='Имя' align='start'>
							<TextField
								size='sm'
								width='md'
								defaultValue='Алексей'
							/>
						</FormSection.Group.Row>
						<FormSection.Group.Action
							title='Электронная почта'
							status='Не подтверждена'
							tone='warning'
							onClick={() => {}}
						/>
						<details
							open={open}
							onToggle={(event) => setOpen(event.currentTarget.open)}
						>
							<summary style={{
								padding: '8px 16px',
								cursor: 'pointer'
							}}
							>
								Часовой пояс — Москва (UTC+3)
							</summary>
							<div style={{padding: '8px 16px 16px'}}>
								Смещение UTC+3
							</div>
						</details>
						<FormSection.Group.Action
							title='Уведомления'
							value='Настроено'
							media={<IconBell size={16} aria-hidden />}
							onClick={() => {}}
						/>
					</FormSection.Group>
				</FormSection>
			</div>
		);
	},
	parameters: story('`Group.Row` с контролами, `Group.Action` и нативный `details` для раскрытия.'),
};

export const EqualControlWidth: Story<FormSectionProps> = {
	name: 'Variants: Equal control width',
	render: function EqualControlWidthRender() {
		const [theme, setTheme] = useState('system');
		const [lang, setLang] = useState('ru');
		const [voice, setVoice] = useState('hold');
		const CONTROL = 200;
		return (
			<div style={{maxWidth: 420}}>
				<FormSection
					variant='card'
					divided
					title='Интерфейс'
				>
					<FormSection.Group>
						<FormSection.Group.Row
							label='Тема оформления'
							hint='Применяется сразу'
							controlWidth={CONTROL}
						>
							<SegmentedControl
								size='sm'
								value={theme}
								onChangeValue={setTheme}
								options={[
									{
										label: 'Светлая',
										value: 'light'
									},
									{
										label: 'Тёмная',
										value: 'dark'
									},
									{
										label: 'Система',
										value: 'system'
									},
								]}
							/>
						</FormSection.Group.Row>
						<FormSection.Group.Row
							label='Язык'
							controlWidth={CONTROL}
						>
							<Select
								size='sm'
								width='full'
								value={lang}
								onChangeValue={(next) => setLang(String(next))}
								options={[
									{
										label: 'Русский',
										value: 'ru'
									},
									{
										label: 'English',
										value: 'en'
									},
								]}
							/>
						</FormSection.Group.Row>
						<FormSection.Group.Row
							label='Голосовой ввод'
							hint='Удержание или переключение'
							controlWidth={CONTROL}
						>
							<SegmentedControl
								size='sm'
								value={voice}
								onChangeValue={setVoice}
								options={[
									{
										label: 'Удержание',
										value: 'hold'
									},
									{
										label: 'Переключение',
										value: 'toggle'
									},
								]}
							/>
						</FormSection.Group.Row>
						<FormSection.Group.Row
							label='Скрывать выполненные через'
							hint='После выполнения задача скрывается из списков и появляется в архиве по таймеру.'
							align='start'
							controlWidth={CONTROL}
						>
							<TextField
								size='sm'
								width='full'
								defaultValue='60'
								aria-label='Минуты'
							/>
						</FormSection.Group.Row>
					</FormSection.Group>
				</FormSection>
			</div>
		);
	},
	parameters: story('`controlWidth` выравнивает правый слот; `hint` переносится без ellipsis.'),
};

export const StackedRows: Story<FormSectionProps> = {
	name: 'Variants: Stacked rows',
	render: function StackedRowsRender() {
		const [color, setColor] = useState(STACKED_COLORS[4]);
		return (
			<div style={{maxWidth: 560}}>
				<FormSection
					variant='card'
					divided
					title='Описание проекта'
					description='Широкий контрол расположен под подписью.'
				>
					<FormSection.Group>
						<FormSection.Group.Row
							layout='stacked'
							label='Публичное описание проекта с дополнительным пояснением для всех участников'
							hint='Длинная подпись переносится, а текст виден всем участникам проекта.'
						>
							<TextField
								width='full'
								defaultValue='Дизайн-система и библиотека интерфейсных компонентов продукта.'
								aria-label='Публичное описание'
							/>
						</FormSection.Group.Row>
						<FormSection.Group.Row
							layout='stacked'
							label='Цвет проекта'
							hint='Свотчи остаются в общем слоте контрола.'
						>
							<ColorSwatchGroup
								label='Цвет проекта'
								colors={STACKED_COLORS}
								value={color}
								onChangeValue={setColor}
							/>
						</FormSection.Group.Row>
					</FormSection.Group>
				</FormSection>
			</div>
		);
	},
	parameters: story('`layout="stacked"`: длинная подпись сверху, широкое поле и свотчи занимают слот на всю ширину.'),
};

export const CardInOverlays: Story<FormSectionProps> = {
	name: 'Compositions: Card in overlays',
	render: function CardInOverlaysRender() {
		const [overlay, setOverlay] = useState<'modal' | 'sheet' | null>(null);
		const [enabled, setEnabled] = useState(true);
		const handleOpenChange = (open: boolean) => {
			if (!open) setOverlay(null);
		};
		const section = (
			<FormSection
				variant='card'
				divided
				title='Настройки проекта'
				description='Рамка отделяет card от поверхности overlay.'
			>
				<FormSection.Group>
					<FormSection.Group.Row label='Уведомления'>
						<Switch checked={enabled} onChangeValue={setEnabled} />
					</FormSection.Group.Row>
					<FormSection.Group.Row
						layout='stacked'
						label='Публичное описание проекта с дополнительным пояснением'
					>
						<TextField
							width='full'
							defaultValue='Компоненты и правила интерфейса продукта.'
							aria-label='Публичное описание проекта'
						/>
					</FormSection.Group.Row>
				</FormSection.Group>
			</FormSection>
		);
		return (
			<>
				<Flex
					align='center'
					width='auto'
					gap='sm'
				>
					<Button onClick={() => setOverlay('modal')}>
						Открыть Modal
					</Button>
					<Button onClick={() => setOverlay('sheet')}>
						Открыть Sheet
					</Button>
				</Flex>
				<Modal open={overlay === 'modal'} onOpenChange={handleOpenChange}>
					<Modal.Header>
						<Modal.Header.Title level={3}>
							Настройки в Modal
						</Modal.Header.Title>
					</Modal.Header>
					<Modal.Body>
						{section}
					</Modal.Body>
				</Modal>
				<Sheet
					open={overlay === 'sheet'}
					onOpenChange={handleOpenChange}
					mode='sidebar'
					width={420}
				>
					<Sheet.Header>
						<Sheet.Header.Title level={3}>
							Настройки в Sheet
						</Sheet.Header.Title>
					</Sheet.Header>
					<Sheet.Body>
						{section}
					</Sheet.Body>
				</Sheet>
			</>
		);
	},
	parameters: story('`variant="card"` с `divided` и stacked-строкой в Modal и Sheet; light/dark переключаются общим toolbar.'),
};

export const WithoutLabel: Story<FormSectionProps> = {
	name: 'Variants: Without label',
	render: function WithoutLabelRender() {
		const [note, setNote] = useState('Комментарий к настройкам');
		return (
			<div style={{maxWidth: 420}}>
				<FormSection
					variant='card'
					divided
					title='Заметка'
					description='Строка без label — контрол на всю ширину.'
				>
					<FormSection.Group>
						<FormSection.Group.Row>
							<TextField
								size='sm'
								width='full'
								value={note}
								onChange={(event) => setNote(event.target.value)}
								aria-label='Заметка'
							/>
						</FormSection.Group.Row>
						<FormSection.Group.Row label='С подписью'>
							<Switch
								checked
							/>
						</FormSection.Group.Row>
					</FormSection.Group>
				</FormSection>
			</div>
		);
	},
	parameters: story('`Group.Row` без `label`: поле занимает всю ширину строки.'),
};

export const SettingsForm: Story<FormSectionProps> = {
	name: 'Compositions: Settings form',
	render: function SettingsFormRender() {
		const pushId = useId();
		const [push, setPush] = useState(true);
		const [density, setDensity] = useState('comfortable');
		const [theme, setTheme] = useState('system');
		const [timezoneOpen, setTimezoneOpen] = useState(false);
		const [clicks, setClicks] = useState(0);

		return (
			<div style={{maxWidth: 420}}>
				<Flex direction='column' gap='lg'>
					<FormSection
						variant='card'
						divided
						title='Уведомления'
						description='Каналы и приоритет сообщений.'
						footer='Права push задаются в системе.'
					>
						<FormSection.Group>
							<FormSection.Group.Row
								label='Пуш-уведомления'
								hint='Только важные события'
								htmlFor={pushId}
							>
								<Switch
									id={pushId}
									checked={push}
									onChangeValue={setPush}
								/>
							</FormSection.Group.Row>
							<FormSection.Group.Row label='Плотность'>
								<SegmentedControl
									size='sm'
									value={density}
									onChangeValue={setDensity}
									options={[
										{
											label: 'Комфорт',
											value: 'comfortable'
										},
										{
											label: 'Плотно',
											value: 'compact'
										},
									]}
								/>
							</FormSection.Group.Row>
							<FormSection.Group.Row label='Тема'>
								<Select
									size='sm'
									width='md'
									value={theme}
									onChangeValue={(next) => setTheme(String(next))}
									options={[
										{
											label: 'Системная',
											value: 'system'
										},
										{
											label: 'Светлая',
											value: 'light'
										},
										{
											label: 'Тёмная',
											value: 'dark'
										},
									]}
								/>
							</FormSection.Group.Row>
						</FormSection.Group>
					</FormSection>

					<FormSection
						divided
						variant='card'
						title='Аккаунт'
					>
						<FormSection.Group>
							<FormSection.Group.Action
								title='Электронная почта'
								status='Не подтверждена'
								tone='warning'
								onClick={() => setClicks((n) => n + 1)}
							/>
						</FormSection.Group>
					</FormSection>

					<FormSection
						divided
						variant='card'
						title='Регион'
					>
						<FormSection.Group>
							<details
								open={timezoneOpen}
								onToggle={(event) => setTimezoneOpen(event.currentTarget.open)}
							>
								<summary style={{
									padding: '8px 16px',
									cursor: 'pointer'
								}}
								>
									Часовой пояс — Москва (UTC+3)
								</summary>
								<FormSection.Group.Row label='Смещение'>
									<Select
										size='sm'
										width='md'
										defaultValue='+3'
										options={[
											{
												label: 'UTC+3',
												value: '+3'
											},
											{
												label: 'UTC+0',
												value: '+0'
											},
										]}
									/>
								</FormSection.Group.Row>
							</details>
							<FormSection.Group.Action
								title='Уведомления'
								value='Настроено'
								media={<IconBell size={16} aria-hidden />}
								onClick={() => setClicks((n) => n + 1)}
							/>
						</FormSection.Group>
					</FormSection>

					{clicks > 0 ? (
						<span data-testid='nav-clicks'>
							Кликов по nav:
							{' '}
							{clicks}
						</span>
					) : null}
				</Flex>
			</div>
		);
	},
	parameters: story('Собранный экран: секции, Group.Row и Group.Action.'),
};

export const EdgeCases: Story<FormSectionProps> = {
	name: 'Edge cases: Long labels and narrow panel',
	render: () => (
		<div style={{maxWidth: 280}}>
			<FormSection
				variant='card'
				divided
				title='Очень длинный заголовок секции настроек уведомлений'
				description='Описание переносится на несколько строк и не вытесняет контролы.'
				footer='Длинное пояснение в футере тоже переносится.'
			>
				<FormSection.Group>
					<FormSection.Group.Row
						layout='stacked'
						label='Очень длинная подпись строки с уточнением по каналу доставки и приоритету'
					>
						<TextField
							label='Адрес для уведомлений'
							placeholder='name@example.com'
							width='full'
						/>
					</FormSection.Group.Row>
					<FormSection.Group.Row
						label='Копировать важные события на почту руководителя'
					>
						<Switch
							defaultChecked
							aria-label='Копировать важные события'
						/>
					</FormSection.Group.Row>
				</FormSection.Group>
			</FormSection>
		</div>
	),
	parameters: story('Узкая панель и длинные строки: перенос подписей, stacked-строка и контролы.'),
};
