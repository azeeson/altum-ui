export type {
	SpacingToken,
	SpacingValue,
	GroupGap,
} from './spacing';

export type {
	ControlSize,
	FieldWidth,
} from './sizes';

export type {
	FlexAlign,
	FlexJustify,
} from './flex';

export type {
	AnchorSide,
	AnchorAlign,
	LabelSide,
	Bleed,
	FieldLabelPosition,
} from './position';

export type {Density} from './density';

export type {FileStatus} from './fileStatus';
export type {Tone, AltumTone, AltumAppearance} from './tone';


/** Сколько колонок CSS Grid занимает ячейка. `full` — вся строка. */
export type GridColSpan = 1 | 2 | 'full';
