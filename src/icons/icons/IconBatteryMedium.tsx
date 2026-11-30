import {icon} from '../createIcon';
import {BATTERY_EMPTY_PATH, BATTERY_LOW_EXTRA, BATTERY_MEDIUM_EXTRA} from '../geometry/battery';

const PATH = BATTERY_EMPTY_PATH + BATTERY_LOW_EXTRA + BATTERY_MEDIUM_EXTRA;

export const IconBatteryMedium = icon(PATH);
