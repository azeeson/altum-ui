import type {ReactNode, Ref} from 'react';
import type {AnchorSide} from '../../types';
import type {EnrichedThroughFn} from '../../core/utils/renderChildren';

/**
 * Сторона подсказки относительно триггера (`TooltipSide`).
 */
export type TooltipSide = AnchorSide;

/**
 * Slot-пропсы триггера Tooltip: приходят первым аргументом render-prop.
 */
export type TooltipTriggerProps = {
	'aria-describedby'?: string;
};

type TooltipBaseProps = {
	content: ReactNode;
	/** Сторона панели. @default `'top'` */
	side?: TooltipSide;
	className?: string;
	/**
	 * Принудительно показать подсказку (визуальные тесты).
	 * Это атрибут, не стейт открытия: ховер по-прежнему считает CSS.
	 */
	open?: boolean;
	/** Задержка появления при hover (мс). Пишется в CSS, без таймера. @default 300 */
	openDelay?: number;
	/** Задержка скрытия (мс) в CSS; native popover закрывается по концу opacity-перехода. @default 100 */
	closeDelay?: number;
	/** Не показывать подсказку */
	disabled?: boolean;
	/** Стабильный хост подсказки, включая disabled и пустой `content`. */
	rootRef?: Ref<HTMLElement>;
};

/**
 * Свойства `Tooltip`.
 * Ховер и клавиатурный фокус — CSS (`:hover`, `:focus-visible`) и CSS Anchor Positioning.
 * Пузырь — ленивый `popover="manual"` в top layer: `overflow` предка его не обрезает.
 * Триггер — render-prop `(props, ref) => …`.
 *
 * @example
 * <Tooltip content="Сохранить">
 *   {(props, ref) => <Button {...props} rootRef={ref}>Сохранить</Button>}
 * </Tooltip>
 */
export type TooltipProps = EnrichedThroughFn<TooltipTriggerProps> & TooltipBaseProps;
