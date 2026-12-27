export type ImageCropShape = 'circle' | 'square';

export interface ImageNaturalSize {
	width: number;
	height: number;
}

/** Минимальный scale, при котором crop всё ещё полностью покрыт изображением */
export function getMinCoverScale(
	natural: ImageNaturalSize,
	cropSize: number,
): number {
	if (natural.width <= 0 || natural.height <= 0 || cropSize <= 0) return 1;
	return Math.max(cropSize / natural.width, cropSize / natural.height);
}

export function getDisplaySize(
	natural: ImageNaturalSize,
	baseScale: number,
	zoom: number,
): {
	width: number;
	height: number
} {
	return {
		width: natural.width * baseScale * zoom,
		height: natural.height * baseScale * zoom,
	};
}

/**
 * Ограничивает offset так, чтобы crop-рамка не выходила за пределы изображения.
 */
export function clampOffset(
	offsetX: number,
	offsetY: number,
	displayWidth: number,
	displayHeight: number,
	cropSize: number,
): {
	offsetX: number;
	offsetY: number
} {
	const maxX = Math.max(0, (displayWidth - cropSize) / 2);
	const maxY = Math.max(0, (displayHeight - cropSize) / 2);
	return {
		offsetX: Math.min(maxX, Math.max(-maxX, offsetX)),
		offsetY: Math.min(maxY, Math.max(-maxY, offsetY)),
	};
}

export interface CropRectangle {
	x: number;
	y: number;
	size: number;
}

export function getCropRectangle(
	natural: ImageNaturalSize,
	baseScale: number,
	zoom: number,
	offsetX: number,
	offsetY: number,
	cropSize: number,
): CropRectangle {
	const display = getDisplaySize(natural, baseScale, zoom);
	const scaleToNatural = natural.width / display.width;
	return {
		x: (display.width / 2 - offsetX - cropSize / 2) * scaleToNatural,
		y: (display.height / 2 - offsetY - cropSize / 2) * scaleToNatural,
		size: cropSize * scaleToNatural,
	};
}

interface ExportCroppedImageParams {
	image: HTMLImageElement;
	natural: ImageNaturalSize;
	baseScale: number;
	zoom: number;
	offsetX: number;
	offsetY: number;
	cropSize: number;
	outputSize: number;
	shape: ImageCropShape;
	fileName?: string;
	mimeType?: string;
	quality?: number;
	/** Сообщение об ошибке экспорта (`t('imageCrop.exportError')`). */
	exportErrorMessage: string;
}

export async function exportCroppedImage({
	image,
	natural,
	baseScale,
	zoom,
	offsetX,
	offsetY,
	cropSize,
	outputSize,
	shape,
	fileName = 'cropped.png',
	mimeType = 'image/png',
	quality = 0.92,
	exportErrorMessage,
}: ExportCroppedImageParams): Promise<{
	blob: Blob;
	file: File;
	dataUrl: string
}> {
	const crop = getCropRectangle(natural, baseScale, zoom, offsetX, offsetY, cropSize);

	const canvas = document.createElement('canvas');
	canvas.width = outputSize;
	canvas.height = outputSize;
	const ctx = canvas.getContext('2d');
	if (!ctx) {
		throw new Error(exportErrorMessage);
	}

	if (shape === 'circle') {
		ctx.beginPath();
		ctx.arc(outputSize / 2, outputSize / 2, outputSize / 2, 0, Math.PI * 2);
		ctx.closePath();
		ctx.clip();
	}

	ctx.drawImage(image, crop.x, crop.y, crop.size, crop.size, 0, 0, outputSize, outputSize);

	const blob = await new Promise<Blob>((resolve, reject) => {
		canvas.toBlob(
			(result) => {
				if (result) resolve(result);
				else reject(new Error(exportErrorMessage));
			},
			mimeType,
			quality,
		);
	});

	const dataUrl = canvas.toDataURL(mimeType, quality);
	const file = new File([blob], fileName, {type: mimeType});

	return {
		blob,
		file,
		dataUrl
	};
}
