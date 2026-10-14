import type {Meta} from '@storybook/react';
import React, {useId, useState} from 'react';
import {FormSection} from './FormSection';
import type {FormSectionProps} from './FormSection.types';
import {Select} from '../Select/Select';
import {Switch} from '../Switch/Switch';
import {SegmentedControl} from '../SegmentedControl/SegmentedControl';
import {TextField} from '../TextField/TextField';
import {Stack} from '../Layout';
import {Collapse} from '../Collapse/Collapse';
import {IconBell} from '../../icons/icons/IconBell';
import {IconClock} from '../../icons/icons/IconClock';
import {componentParameters, story, Story} from '../../storybook/meta';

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
								onChange={setPush}
							/>
						</FormSection.Group.Row>
						<FormSection.Group.Row label='Эл. почта'>
							<Switch
								checked={mail}
								onChange={setMail}
							/>
						</FormSection.Group.Row>
					</FormSection.Group>
					<FormSection.Group>
						<FormSection.Group.Action
							title='Электронная почта'
							status='Не подтверждена'
							statusTone='warning'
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
	render: function VariantsRender() {
		const [a, setA] = useState(true);
		const [b, setB] = useState(false);
		return (
			<Stack gap='lg' style={{maxWidth: 420}}>
				<FormSection
					variant='plain'
					divided
					title='Plain'
					description='Прозрачная группа без chrome.'
				>
					<FormSection.Group>
						<FormSection.Group.Row label='Пуш'>
							<Switch checked={a} onChange={setA} />
						</FormSection.Group.Row>
						<FormSection.Group.Row label='Эл. почта'>
							<Switch checked={b} onChange={setB} />
						</FormSection.Group.Row>
					</FormSection.Group>
				</FormSection>
				<FormSection
					variant='card'
					divided
					title='Card'
					description='Elevated-карточка у Group.'
				>
					<FormSection.Group>
						<FormSection.Group.Row label='Пуш'>
							<Switch checked={a} onChange={setA} />
						</FormSection.Group.Row>
						<FormSection.Group.Row label='Эл. почта'>
							<Switch checked={b} onChange={setB} />
						</FormSection.Group.Row>
					</FormSection.Group>
				</FormSection>
			</Stack>
		);
	},
	parameters: story('`variant` `plain` и `card` на корне секции.'),
};

export const RowsAndActions: Story<FormSectionProps> = {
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
								onChange={setOn}
							/>
						</FormSection.Group.Row>
						<FormSection.Group.Row label='Режим'>
							<SegmentedControl
								size='sm'
								value={mode}
								onChange={setMode}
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
								onChange={(next) => setLang(String(next))}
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
						<FormSection.Group.Row label='Имя' align='top'>
							<TextField
								size='sm'
								width='md'
								defaultValue='Алексей'
							/>
						</FormSection.Group.Row>
						<FormSection.Group.Action
							title='Электронная почта'
							status='Не подтверждена'
							statusTone='warning'
							onClick={() => {}}
						/>
						<FormSection.Group.Action
							title='Часовой пояс'
							value='Москва'
							media={<IconClock size={16} aria-hidden />}
							status='Активен'
							statusTone='success'
							expanded={open}
							onClick={() => setOpen((v) => !v)}
						/>
						<Collapse open={open}>
							<div style={{padding: '8px 16px 16px'}}>
								Смещение UTC+3
							</div>
						</Collapse>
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
	parameters: story('`Group.Row` с контролами и `Group.Action` с аккордеоном.'),
};

export const WithoutLabel: Story<FormSectionProps> = {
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
								onChange={() => {}}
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
	render: function SettingsFormRender() {
		const pushId = useId();
		const [push, setPush] = useState(true);
		const [density, setDensity] = useState('comfortable');
		const [theme, setTheme] = useState('system');
		const [timezoneOpen, setTimezoneOpen] = useState(false);
		const [clicks, setClicks] = useState(0);

		return (
			<div style={{maxWidth: 420}}>
				<Stack gap='lg'>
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
									onChange={setPush}
								/>
							</FormSection.Group.Row>
							<FormSection.Group.Row label='Плотность'>
								<SegmentedControl
									size='sm'
									value={density}
									onChange={setDensity}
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
									onChange={(next) => setTheme(String(next))}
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
								statusTone='warning'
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
							<FormSection.Group.Action
								title='Часовой пояс'
								description='Влияет на отчёты и напоминания'
								value='Москва (UTC+3)'
								media={<IconClock size={16} aria-hidden />}
								status='Активен'
								statusTone='success'
								expanded={timezoneOpen}
								onClick={() => setTimezoneOpen((open) => !open)}
							/>
							<Collapse open={timezoneOpen}>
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
							</Collapse>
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
				</Stack>
			</div>
		);
	},
	parameters: story('Собранный экран: секции, Group.Row и Group.Action.'),
};
