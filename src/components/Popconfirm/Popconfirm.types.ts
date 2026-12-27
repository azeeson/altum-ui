import type {ReactNode, Ref} from 'react';
import type {RenderChildrenFn} from '../../core/utils/renderChildren';
import type {AnchorAlign, AnchorSide} from '../../types';
import type {PopoverTriggerSlotProps} from '../Popover/Popover';

/**
 * Свойства `Popconfirm` — подтверждение действия в поповере у триггера.
 */
export interface PopconfirmProps {
	/**
	 * Якорь: render-prop `(props, ref) => …`, как у `Popover`.
	 * @example
	 * trigger={(props, ref) => <Button {...props} rootRef={ref}>Удалить</Button>}
	 */
	trigger: RenderChildrenFn<PopoverTriggerSlotProps>;
	/** Заголовок вопроса. */
	title?: ReactNode;
	/** Пояснение под заголовком. */
	description?: ReactNode;
	/** Текст подтверждения. По умолчанию — локализованный. */
	confirmLabel?: string;
	/** Текст отмены. По умолчанию — локализованный. */
	cancelLabel?: string;
	/** Тон подтверждающего действия. @default 'brand' */
	tone?: 'brand' | 'danger';
	/** @deprecated Используйте `tone`. */
	status?: 'default' | 'danger';
	/** Подтверждение: вызывается до закрытия. */
	onConfirm?: () => void;
	/** Отмена: вызывается до закрытия. */
	onCancel?: () => void;
	/** Управляемая видимость. */
	open?: boolean;
	/** Открыть при монтировании. */
	defaultOpen?: boolean;
	/** Смена видимости. */
	onOpenChange?: (open: boolean) => void;
	/** Сторона панели. @default 'top' */
	side?: AnchorSide;
	/** Выравнивание у якоря. @default 'center' */
	align?: AnchorAlign;
	/** Состояние подтверждения: кнопка показывает спиннер, повтор блокируется. */
	loading?: boolean;
	/** Не открывать поповер. */
	disabled?: boolean;
	/** Корень панели. */
	rootRef?: Ref<HTMLElement>;
	/** className панели. */
	className?: string;
	/** Доступное имя панели без заголовка. */
	'aria-label'?: string;
}
