
import {
	commonRu,
} from './domains/common';
import {
	actionListRu,
	buttonGroupRu,
	commandPaletteRu,
	menuRu,
	overflowRu,
	popconfirmRu,
} from './domains/actions';
import {
	customSelectRu,
	listboxRu,
	ratingRu,
	searchFieldRu,
	selectRu,
	sliderRu,
	suggestFieldRu,
} from './domains/fields';
import {
	confirmDialogRu,
	imageLightboxRu,
	modalRu,
	sheetRu,
} from './domains/overlays';
import {
	avatarRu,
	chartRu,
	chipRu,
	fileListRu,
	imageCropRu,
	imageGalleryRu,
	paginationRu,
	sortableRu,
	tableRu,
	uploadRu,
	virtualListRu,
} from './domains/data';
import {
	sidebarRu,
	skipLinkRu,
	stepsRu,
} from './domains/navigation';
import {
	bubbleRu,
	pullToRefreshRu,
	spinnerRu,
} from './domains/feedback';
import {
	calendarRu,
	dateRangeFieldRu,
	dayStripRu,
	timeFieldRu,
} from './domains/dates';
import {
	numberFieldRu,
	passwordRu,
	pinInputRu,
} from './domains/forms';

/**
 * Встроенный словарь русского языка (эталон для типа {@link Messages}).
 */
export const ru = {
	common: commonRu,
	avatar: avatarRu,
	chart: chartRu,
	calendar: calendarRu,
	dayStrip: dayStripRu,
	timeField: timeFieldRu,
	dateRangeField: dateRangeFieldRu,
	select: selectRu,
	customSelect: customSelectRu,
	listbox: listboxRu,
	suggestField: suggestFieldRu,
	sheet: sheetRu,
	modal: modalRu,
	confirmDialog: confirmDialogRu,
	table: tableRu,
	pagination: paginationRu,
	sortable: sortableRu,
	upload: uploadRu,
	imageCrop: imageCropRu,
	imageGallery: imageGalleryRu,
	imageLightbox: imageLightboxRu,
	sidebar: sidebarRu,
	password: passwordRu,
	numberField: numberFieldRu,
	pinInput: pinInputRu,
	searchField: searchFieldRu,
	slider: sliderRu,
	rating: ratingRu,
	actionList: actionListRu,
	commandPalette: commandPaletteRu,
	pullToRefresh: pullToRefreshRu,
	spinner: spinnerRu,
	steps: stepsRu,
	bubble: bubbleRu,
	chip: chipRu,
	fileList: fileListRu,
	virtualList: virtualListRu,
	skipLink: skipLinkRu,
	overflow: overflowRu,
	buttonGroup: buttonGroupRu,
	menu: menuRu,
	popconfirm: popconfirmRu,
} as const;
