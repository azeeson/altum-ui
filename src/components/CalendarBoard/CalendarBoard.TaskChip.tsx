import type {CSSProperties, ElementType, Ref} from 'react';
import {CalendarBoardEvent} from './CalendarBoard.Event';
import {
	useCalendarBoard,
	useCalendarBoardTaskHover,
	type CalendarBoardContextValue,
	type CalendarBoardTaskRenderProps,
} from './CalendarBoard.context';
import styles from './CalendarBoard.module.css';
import {cn} from '../../core/utils/cn';
import type {CalendarBoardTaskChipProps} from './CalendarBoard.types';

export type {CalendarBoardTaskChipProps} from './CalendarBoard.types';

type CustomTaskProps = Omit<
	CalendarBoardTaskRenderProps,
	'highlighted' | 'onMouseEnter' | 'onMouseLeave'
> & {
	renderTask: NonNullable<CalendarBoardContextValue['renderTask']>;
	highlighted?: boolean;
};

const CustomTask = ({
	renderTask,
	highlighted: highlightedProp,
	...props
}: CustomTaskProps) => {
	const hover = useCalendarBoardTaskHover(props.task.id);

	return (
		<>
			{renderTask({
				...props,
				highlighted: highlightedProp ?? hover.highlighted,
				onMouseEnter: hover.onMouseEnter,
				onMouseLeave: hover.onMouseLeave,
			})}
		</>
	);
};

/**
 * Чип / бар / timed-блок задачи.
 * Клик и hover читает предок по `data-task-id`. Подсветка — на корне доски.
 */
export const CalendarBoardTaskChip = ({
	task,
	layout = 'chip',
	continuesBefore = false,
	continuesAfter = false,
	timeLabel,
	className,
	style,
	highlighted: highlightedProp,
	rootRef,
	...rest
}: CalendarBoardTaskChipProps) => {
	const {onTaskClick, renderTask} = useCalendarBoard('CalendarBoard.TaskChip');
	const highlighted = highlightedProp ?? false;
	const actionable = Boolean(onTaskClick);
	const openTask = () => onTaskClick?.(task);

	if (renderTask) {
		return (
			<CustomTask
				renderTask={renderTask}
				task={task}
				layout={layout}
				highlighted={highlightedProp}
				continuesBefore={continuesBefore}
				continuesAfter={continuesAfter}
				timeLabel={timeLabel}
				onClick={actionable ? openTask : undefined}
				className={className}
				style={style}
			/>
		);
	}

	if (layout === 'bar' || layout === 'timed') {
		return (
			<CalendarBoardEvent
				{...rest}
				rootRef={rootRef}
				layout={layout}
				title={task.title}
				timeLabel={timeLabel}
				color={task.color}
				continuesBefore={continuesBefore}
				continuesAfter={continuesAfter}
				highlighted={highlighted}
				className={className}
				style={style}
				data-task-id={task.id}
				data-task-hover={highlightedProp === undefined ? '' : highlightedProp ? 'controlled' : 'disabled'}
			/>
		);
	}

	const Tag = (actionable ? 'button' : 'span') as ElementType;
	const colorStyle = task.color
		? ({
			'--altum-calendar-board-dot-color': task.color,
			'--altum-calendar-board-task-color': task.color,
		} as CSSProperties)
		: undefined;

	return (
		<Tag
			{...rest}
			{...(actionable ? {type: 'button' as const} : null)}
			ref={rootRef as Ref<HTMLButtonElement>}
			className={cn(styles.chip, className)}
			style={colorStyle || style ? {
				...colorStyle,
				...style
			} : undefined}
			data-task-id={task.id}
			data-task-hover={highlightedProp === undefined ? '' : highlightedProp ? 'controlled' : 'disabled'}
			data-completed={task.completed ? '' : undefined}
			data-highlighted={highlighted ? '' : undefined}
			title={task.title}
		>
			<span className={styles.chipDot} aria-hidden='true' />
			<span className={styles.chipTitle}>
				{task.title}
			</span>
		</Tag>
	);
};
