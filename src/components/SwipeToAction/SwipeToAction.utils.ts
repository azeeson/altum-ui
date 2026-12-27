import type {SwipeAction} from './SwipeToAction.types';
import {rubberBand} from '../../core/utils/math';

export function findSwipeTriggerIndex(actions: SwipeAction[]): number {
	return actions.findIndex((action) => action.swipeToTrigger);
}

interface CalculateXParams {
	diffX: number;
	leftOpenWidth: number;
	rightOpenWidth: number;
	swipeToTriggerThreshold: number;
	hasLeftTrigger: boolean;
	hasRightTrigger: boolean;
	hasLeftActions: boolean;
	hasRightActions: boolean;
}

export const calculateCappedX = ({
	diffX,
	leftOpenWidth,
	rightOpenWidth,
	swipeToTriggerThreshold,
	hasLeftTrigger,
	hasRightTrigger,
	hasLeftActions,
	hasRightActions,
}: CalculateXParams): [number, 'left' | 'right' | null] => {
	let cappedX = diffX;
	let activeSide: 'left' | 'right' | null = null;

	if ((diffX > 0 && !hasLeftActions) || (diffX < 0 && !hasRightActions)) {
		return [0, null];
	}

	if (hasLeftTrigger && diffX > swipeToTriggerThreshold) {
		activeSide = 'left';
		cappedX = rubberBand(diffX, swipeToTriggerThreshold, 0.18);
	} else if (hasRightTrigger && diffX < -swipeToTriggerThreshold) {
		activeSide = 'right';
		cappedX = rubberBand(diffX, swipeToTriggerThreshold, 0.18);
	} else if (diffX > leftOpenWidth) {
		cappedX = rubberBand(diffX, leftOpenWidth, 0.28);
	} else if (diffX < -rightOpenWidth) {
		cappedX = rubberBand(diffX, rightOpenWidth, 0.28);
	}

	return [cappedX, activeSide];
};
