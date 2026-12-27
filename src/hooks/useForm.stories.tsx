import type {Meta} from '@storybook/react';
import React, {useRef} from 'react';
import {compose, pattern, required} from '../shared/form/formRules';
import {useForm, type UseFormReturn} from './useForm';
import {useFormContext, useFormProvider} from './useFormProvider';
import {TextField} from '../components/TextField/TextField';
import {Button} from '../components/Button/Button';
import {Alert} from '../components/Alert/Alert';
import {useFormSummary} from './useFormSummary';
import {componentParameters, story, Story} from '../storybook/meta';

const emailRules = {
	validate: compose(
		required('Электронная почта обязательна для заполнения'),
		pattern(
			/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
			'Неверный формат почты. Пример: user@mail.ru',
		),
	),
};

const UseFormDemo = () => {
	const {values, errors, register} = useForm({email: ''});

	const emailRegister = register('email', emailRules);

	return (
		<div
			style={{
				maxWidth: 300,
				display: 'flex',
				flexDirection: 'column',
				gap: 'var(--altum-g-space-4)',
			}}
		>
			<TextField
				label='Электронная почта'
				error={errors.email}
				{...emailRegister}
			/>
			<Button
				
				size='sm'
				onClick={() => alert(JSON.stringify(values))}
			>
				Зарегистрироваться
			</Button>
		</div>
	);
};

export default {
	title: 'altum/Hooks/useForm',
	component: UseFormDemo,
	tags: ['autodocs'],
	parameters: componentParameters('Хук простой валидации полей формы.'),
} satisfies Meta<typeof UseFormDemo>;

const NestedEmailField = () => {
	const {errors, register} = useFormContext<{email: string}>();

	return (
		<TextField
			label='Электронная почта'
			error={errors.email}
			{...register('email', emailRules)}
		/>
	);
};

const UseFormProviderDemo = () => {
	const {FormProvider, values} = useFormProvider({email: ''});

	return (
		<FormProvider>
			<div
				style={{
					maxWidth: 300,
					display: 'flex',
					flexDirection: 'column',
					gap: 'var(--altum-g-space-4)',
				}}
			>
				<NestedEmailField />
				<Button
					
					size='sm'
					onClick={() => alert(JSON.stringify(values))}
				>
					Зарегистрироваться
				</Button>
			</div>
		</FormProvider>
	);
};

type QueueFormValues = {
	name: string;
	count: number;
	profile: {city: string};
};

const queueInitialValues: QueueFormValues = {
	name: 'initial',
	count: 0,
	profile: {city: 'Initial'},
};

const queueBaseValues: QueueFormValues = {
	name: 'base',
	count: 10,
	profile: {city: 'Base'},
};

const QueueAction = ({children, onClick}: {
	children: string;
	onClick: () => void
}) => (
	<button type='button' onClick={onClick}>
		{children}
	</button>
);

const FormQueueControls = ({form}: {form: UseFormReturn<QueueFormValues>}) => {
	const {values, isDirty, setValue, setValues, reset} = form;

	return (
		<div style={{
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'flex-start',
			gap: 8
		}}
		>
			<output data-testid='form-queue-values'>
				{JSON.stringify(values)}
			</output>
			<output data-testid='form-queue-dirty'>
				{String(isDirty)}
			</output>
			<QueueAction onClick={() => reset(queueBaseValues)}>
				reset(B)
			</QueueAction>
			<QueueAction onClick={() => reset()}>
				reset()
			</QueueAction>
			<QueueAction onClick={() => setValue('name', 'changed')}>
				setValue
			</QueueAction>
			<QueueAction
				onClick={() => {
					reset(queueBaseValues);
					setValue('name', 'next');
				}}
			>
				reset(B) → setValue
			</QueueAction>
			<QueueAction
				onClick={() => {
					setValues((previous) => ({
						...previous,
						name: 'first',
						count: previous.count + 1,
					}));
					setValues((previous) => ({
						...previous,
						name: `${previous.name} → second`,
						count: previous.count + 1,
					}));
				}}
			>
				setValues ×2
			</QueueAction>
			<QueueAction
				onClick={() => {
					setValues((previous) => ({
						...previous,
						name: 'changed'
					}));
					reset();
				}}
			>
				setValues → reset()
			</QueueAction>
			<QueueAction
				onClick={() => {
					reset(queueBaseValues);
					setValues((previous) => ({
						...previous,
						name: `${previous.name} → updated`,
						count: previous.count + 1,
					}));
				}}
			>
				reset(B) → setValues
			</QueueAction>
			<QueueAction
				onClick={() => {
					setValues((previous) => ({
						...previous,
						name: 'changed'
					}));
					reset(queueBaseValues);
				}}
			>
				setValues → reset(B)
			</QueueAction>
			<QueueAction
				onClick={() => {
					reset(queueBaseValues);
					setValues((previous) => ({
						...previous,
						profile: {...previous.profile},
					}));
				}}
			>
				reset(B) → equal setValues
			</QueueAction>
		</div>
	);
};

const UseFormQueueDemo = () => {
	const form = useForm(queueInitialValues);
	return <FormQueueControls form={form} />;
};

const NestedFormQueueControls = () => {
	const form = useFormContext<QueueFormValues>();
	return <FormQueueControls form={form} />;
};

const UseFormProviderQueueDemo = () => {
	const {FormProvider} = useFormProvider(queueInitialValues);

	return (
		<FormProvider>
			<NestedFormQueueControls />
		</FormProvider>
	);
};

export const Playground: Story<typeof UseFormDemo> = {
	parameters: story('`register` + `compose(required, pattern)`.'),
};

export const Provider: Story<typeof UseFormDemo> = {
	render: () => <UseFormProviderDemo />,
	parameters: story('`FormProvider` и `useFormContext` во вложенном поле.'),
};

export const FunctionalQueue: Story<typeof UseFormDemo> = {
	render: () => <UseFormQueueDemo />,
	parameters: story('Синхронные цепочки `setValue`, `setValues` и `reset`.'),
};

export const ProviderFunctionalQueue: Story<typeof UseFormDemo> = {
	render: () => <UseFormProviderQueueDemo />,
	parameters: story('Синхронная очередь через `FormProvider` и `useFormContext`.'),
};


const SummaryFormDemo = () => {
	const formRef = useRef<HTMLFormElement>(null);
	const form = useForm({
		email: '',
		name: ''
	});
	const summary = useFormSummary({
		formRef,
		errors: form.errors
	});

	return (
		<form
			ref={formRef}
			onSubmit={form.handleSubmit(
				() => undefined,
				() => {
					summary.focusFirstError();
				},
			)}
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: 'var(--altum-g-space-4)',
				maxWidth: 320
			}}
		>
			{summary.hasErrors ? (
				<Alert
					id={summary.summaryId}
					tone='danger'
					title={`Ошибок: ${summary.count}`}
				>
					{summary.messages.join('; ')}
				</Alert>
			) : null}
			<TextField
				label='Имя'
				error={form.errors.name}
				{...form.register('name', {validate: required('Укажите имя')})}
			/>
			<TextField
				label='Электронная почта'
				error={form.errors.email}
				{...form.register('email', emailRules)}
			/>
			<Button
				type='submit'
				
				size='sm'
			>
				Отправить
			</Button>
		</form>
	);
};

export const Summary: Story<typeof UseFormDemo> = {
	render: () => <SummaryFormDemo />,
	parameters: story('`useFormSummary`: итог ошибок и фокус на первом невалидном поле.'),
};
