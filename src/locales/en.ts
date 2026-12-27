import type {Messages} from './types';

import {
	commonEn,
} from './domains/common';
import {
	actionListEn,
	buttonGroupEn,
	commandPaletteEn,
	menuEn,
	overflowEn,
	popconfirmEn,
} from './domains/actions';
import {
	customSelectEn,
	listboxEn,
	ratingEn,
	searchFieldEn,
	selectEn,
	sliderEn,
	suggestFieldEn,
} from './domains/fields';
import {
	confirmDialogEn,
	imageLightboxEn,
	modalEn,
	sheetEn,
} from './domains/overlays';
import {
	avatarEn,
	chartEn,
	chipEn,
	fileListEn,
	imageCropEn,
	imageGalleryEn,
	paginationEn,
	sortableEn,
	tableEn,
	uploadEn,
	virtualListEn,
} from './domains/data';
import {
	sidebarEn,
	skipLinkEn,
	stepsEn,
} from './domains/navigation';
import {
	bubbleEn,
	pullToRefreshEn,
	spinnerEn,
} from './domains/feedback';
import {
	calendarEn,
	dateRangeFieldEn,
	dayStripEn,
	timeFieldEn,
} from './domains/dates';
import {
	numberFieldEn,
	passwordEn,
	pinInputEn,
} from './domains/forms';

/**
 * Встроенный словарь английского языка.
 */
export const en: Messages = {
	common: commonEn,
	avatar: avatarEn,
	chart: chartEn,
	calendar: calendarEn,
	dayStrip: dayStripEn,
	timeField: timeFieldEn,
	dateRangeField: dateRangeFieldEn,
	select: selectEn,
	customSelect: customSelectEn,
	listbox: listboxEn,
	suggestField: suggestFieldEn,
	sheet: sheetEn,
	modal: modalEn,
	confirmDialog: confirmDialogEn,
	table: tableEn,
	pagination: paginationEn,
	sortable: sortableEn,
	upload: uploadEn,
	imageCrop: imageCropEn,
	imageGallery: imageGalleryEn,
	imageLightbox: imageLightboxEn,
	sidebar: sidebarEn,
	password: passwordEn,
	numberField: numberFieldEn,
	pinInput: pinInputEn,
	searchField: searchFieldEn,
	slider: sliderEn,
	rating: ratingEn,
	actionList: actionListEn,
	commandPalette: commandPaletteEn,
	pullToRefresh: pullToRefreshEn,
	spinner: spinnerEn,
	steps: stepsEn,
	bubble: bubbleEn,
	chip: chipEn,
	fileList: fileListEn,
	virtualList: virtualListEn,
	skipLink: skipLinkEn,
	overflow: overflowEn,
	buttonGroup: buttonGroupEn,
	menu: menuEn,
	popconfirm: popconfirmEn,
};
