import type {ReactElement} from 'react';
import type {ControlRowProps} from './Layout.types';
export type {ControlRowProps} from './Layout.types';

import {createFlexPreset} from '../../base/Flex';
import {LayoutItem} from './LayoutItem';

type ControlRowComponent = {
	(props: ControlRowProps): ReactElement;
	Item: typeof LayoutItem;
};

/**
 * Ряд для смешивания контролов: TextField + Chip + Button + Select и т.п.
 *
 * @component
 * @example
 * <ControlRow align="end">
 *   <ControlRow.Item grow>
 *     <TextField label="Поиск" />
 *   </ControlRow.Item>
 *   <Button variant="primary">Найти</Button>
 * </ControlRow>
 */
export const ControlRow: ControlRowComponent = Object.assign(
	createFlexPreset<ControlRowProps>('ControlRow', {
		direction: 'row',
		gap: 'sm',
		align: 'center',
		justify: 'start',
		wrap: true,
		width: 'auto',
		role: 'group',
	}),
	{Item: LayoutItem},
);
