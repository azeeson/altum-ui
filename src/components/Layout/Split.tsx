import type {SplitProps} from './Layout.types';
export type {SplitProps} from './Layout.types';

import {createFlexPreset} from '../../base/Flex';

/**
 * Горизонтальный ряд с `justify-content: space-between`: левый и правый блоки
 * у противоположных краёв (page header, toolbar, строка списка).
 *
 * @component
 * @example
 * <Split>
 *   <h2>Задачи</h2>
 *   <Button size="sm">Добавить</Button>
 * </Split>
 */
export const Split = createFlexPreset<SplitProps>('Split', {
	direction: 'row',
	gap: 'md',
	align: 'center',
	wrap: true,
	width: 'auto',
}, {justify: 'between'});
