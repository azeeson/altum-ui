import type {InlineProps} from './Layout.types';
export type {InlineProps} from './Layout.types';

import {createFlexPreset} from '../../base/Flex';

/**
 * Горизонтальный кластер с переносом: чипы, теги, кнопки, бейджи, метаданные.
 * По умолчанию `width: auto`; `width="full"` растягивает ряд на всю ширину родителя.
 *
 * @component
 * @example
 * <Inline gap="sm" align="center">
 *   <Badge>Новый</Badge>
 *   <span>Заказ #1024</span>
 * </Inline>
 */
export const Inline = createFlexPreset<InlineProps>('Inline', {
	direction: 'row',
	gap: 'sm',
	align: 'center',
	justify: 'start',
	wrap: true,
	width: 'auto',
});
