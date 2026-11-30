import type {ImageCropProps} from './ImageCrop.types';
export type {
	ImageCropShape,
	ImageCropResult,
	ImageCropProps,
} from './ImageCrop.types';

import {
	useCallback,
	useLayoutEffect,
	useRef,
	useState,
	type KeyboardEvent,
	type PointerEvent as ReactPointerEvent,
	type SyntheticEvent,
} from 'react';
import {Button} from '../Button/Button';
import {DialogLayout} from '../internal/DialogLayout/DialogLayout';
import {Text} from '../Text/Text';
import {Title} from '../Title/Title';
import {cn} from '../../core/utils/cn';
import {beginPointerDrag} from '../../core/utils/dom';
import {useFallbackId} from '../../hooks/useFallbackId';
import {
	clampOffset,
	exportCroppedImage,
	getDisplaySize,
	getMinCoverScale,
	type ImageNaturalSize,
} from './ImageCrop.utils';
import {useObjectUrl} from './useObjectUrl';
import styles from './ImageCrop.module.css';
import {useLocale} from '../../locales/localeContext';
import {ruSlice as ru_imageCrop} from '../../locales/slices/imageCrop.ru';

const localeFallback = {
	imageCrop: ru_imageCrop,
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.1;
const HANDLES = [
	'nw',
	'ne',
	'se',
	'sw',
] as const;

/** Чужой origin — с CORS, иначе canvas «грязный». blob/data и свой origin не трогаем. */
function crossOriginForCanvas(src: string): 'anonymous' | undefined {
	if (src.startsWith('blob:') || src.startsWith('data:')) return undefined;
	if (typeof location === 'undefined') return undefined;
	try {
		const origin = new URL(src, location.href).origin;
		return origin === location.origin ? undefined : 'anonymous';
	} catch {
		return undefined;
	}
}

interface CropTransform {
	x: number;
	y: number;
	zoom: number;
}

interface LoadedFrame extends ImageNaturalSize {
	src: string;
}

/**
 * Модальное окно обрезки изображения с pan/zoom и экспортом в файл.
 * Слой присутствия — `Overlay` (`variant="modal"`, нативный `<dialog>`).
 * Корень — `DialogLayout`, заголовок — `Title`.
 * Сдвиг и масштаб пишутся в CSS-переменные сцены и не перерисовывают диалог на каждый пиксель.
 *
 * @component
 * @example
 * <ImageCrop
 *   open={open}
 *   file={selectedFile}
 *   shape="circle"
 *   onCrop={handleCrop}
 *   onOpenChange={setOpen}
 * />
 */
export function ImageCrop({
	open,
	onOpenChange,
	file = null,
	src = null,
	shape = 'circle',
	cropSize = 280,
	outputSize = 512,
	title,
	confirmLabel,
	cancelLabel,
	className,
	style,
	onCrop,
	onClick,
	rootRef,
	...rest
}: ImageCropProps) {
	const {t} = useLocale(localeFallback);
	const titleId = useFallbackId(rest.id ? `${rest.id}-title` : undefined);
	const stageRef = useRef<HTMLDivElement>(null);
	const imageElRef = useRef<HTMLImageElement | null>(null);
	const sourceRef = useRef<string | null>(null);
	const transformRef = useRef<CropTransform>({
		x: 0,
		y: 0,
		zoom: 1,
	});

	const [frame, setFrame] = useState<LoadedFrame | null>(null);
	const [failure, setFailure] = useState<{
		src: string;
		message: string;
	} | null>(null);
	const [busy, setBusy] = useState(false);

	const objectUrl = useObjectUrl(file, open);
	const imageSrc = objectUrl ?? src ?? null;
	const natural: ImageNaturalSize | null = open && frame && imageSrc === frame.src
		? frame
		: null;
	const error = failure && failure.src === imageSrc ? failure.message : null;
	const baseScale = natural ? getMinCoverScale(natural, cropSize) : 1;

	const close = useCallback(() => onOpenChange(false), [onOpenChange]);

	const paintTransform = useCallback(() => {
		const stage = stageRef.current;
		if (!stage || !natural) return;
		const {x, y, zoom} = transformRef.current;
		const display = getDisplaySize(natural, baseScale, zoom);
		stage.style.setProperty('--local-crop-w', `${display.width}px`);
		stage.style.setProperty('--local-crop-h', `${display.height}px`);
		stage.style.setProperty('--local-crop-x', `${x}px`);
		stage.style.setProperty('--local-crop-y', `${y}px`);
		const value = String(Number(zoom.toFixed(2)));
		stage.querySelectorAll<HTMLElement>('[role="slider"]').forEach((node) => {
			node.setAttribute('aria-valuenow', value);
		});
	}, [natural, baseScale]);

	const commitTransform = useCallback((x: number, y: number, zoom: number) => {
		const nextZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom));
		if (!natural) {
			transformRef.current = {
				x,
				y,
				zoom: nextZoom,
			};
			return;
		}
		const size = getDisplaySize(natural, baseScale, nextZoom);
		const clamped = clampOffset(x, y, size.width, size.height, cropSize);
		transformRef.current = {
			x: clamped.offsetX,
			y: clamped.offsetY,
			zoom: nextZoom,
		};
		paintTransform();
	}, [
		natural,
		baseScale,
		cropSize,
		paintTransform,
	]);

	const readImage = useCallback((image: HTMLImageElement) => {
		const shown = image.getAttribute('src');
		if (!shown || shown !== imageSrc) return;
		const width = image.naturalWidth;
		const height = image.naturalHeight;
		if (width > 0 && height > 0) {
			setFrame((prev) => {
				if (
					prev
					&& prev.src === shown
					&& prev.width === width
					&& prev.height === height
				) return prev;
				return {
					src: shown,
					width,
					height,
				};
			});
			setFailure((prev) => (prev && prev.src === shown ? null : prev));
			return;
		}
		if (!image.complete) return;
		const message = t('imageCrop.loadError');
		setFailure((prev) => {
			if (prev && prev.src === shown && prev.message === message) return prev;
			return {
				src: shown,
				message,
			};
		});
		setFrame((prev) => (prev && prev.src === shown ? null : prev));
	}, [imageSrc, t]);

	const assignImage = useCallback((node: HTMLImageElement | null) => {
		imageElRef.current = node;
		if (!node?.complete) return;
		readImage(node);
	}, [readImage]);

	const handleImageEvent = (event: SyntheticEvent<HTMLImageElement>) => {
		readImage(event.currentTarget);
	};

	useLayoutEffect(() => {
		const sourceKey = open && imageSrc ? imageSrc : null;
		if (sourceRef.current !== sourceKey) {
			sourceRef.current = sourceKey;
			transformRef.current = {
				x: 0,
				y: 0,
				zoom: 1,
			};
		}
		if (!natural) return;
		const {x, y, zoom} = transformRef.current;
		commitTransform(x, y, zoom);
	}, [
		open,
		imageSrc,
		natural,
		commitTransform,
	]);

	const startPanDrag = (event: ReactPointerEvent) => {
		if (event.button !== 0 || !natural) return;
		event.preventDefault();
		const {x: originX, y: originY, zoom} = transformRef.current;
		beginPointerDrag({
			target: event.currentTarget,
			pointerId: event.pointerId,
			startX: event.clientX,
			startY: event.clientY,
			onMove: ({dx, dy}) => {
				commitTransform(originX + dx, originY + dy, zoom);
			},
		});
	};

	const startScaleDrag = (event: ReactPointerEvent) => {
		event.stopPropagation();
		if (event.button !== 0 || !natural || !stageRef.current) return;
		const stage = stageRef.current.getBoundingClientRect();
		const {x: originX, y: originY, zoom: originZoom} = transformRef.current;
		const centerX = stage.left + stage.width / 2 + originX;
		const centerY = stage.top + stage.height / 2 + originY;
		const vectorX = event.clientX - centerX;
		const vectorY = event.clientY - centerY;
		beginPointerDrag({
			target: event.currentTarget,
			pointerId: event.pointerId,
			startX: event.clientX,
			startY: event.clientY,
			onMove: ({event: moveEvent}) => {
				const nextX = moveEvent.clientX - centerX;
				const nextY = moveEvent.clientY - centerY;
				const ratio = Math.hypot(nextX, nextY) / (Math.hypot(vectorX, vectorY) || 1);
				commitTransform(originX, originY, originZoom * ratio);
			},
		});
	};

	const handleScaleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		const {x, y, zoom} = transformRef.current;
		let next = zoom;
		if (event.key === 'ArrowUp' || event.key === 'ArrowRight') next = zoom + ZOOM_STEP;
		else if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') next = zoom - ZOOM_STEP;
		else if (event.key === 'Home') next = MIN_ZOOM;
		else if (event.key === 'End') next = MAX_ZOOM;
		else return;
		event.preventDefault();
		commitTransform(x, y, next);
	};

	const handleConfirm = async () => {
		const image = imageElRef.current;
		if (!natural || !image || !imageSrc || !onCrop) {
			close();
			return;
		}
		const baseName = file?.name?.replace(/\.\w+$/, '');
		const fileName = baseName ? `${baseName}-cropped.png` : 'cropped.png';
		setBusy(true);
		try {
			const {x, y, zoom} = transformRef.current;
			const result = await exportCroppedImage({
				image,
				natural,
				baseScale,
				zoom,
				offsetX: x,
				offsetY: y,
				cropSize,
				outputSize,
				shape,
				exportErrorMessage: t('imageCrop.exportError'),
				fileName,
			});
			onCrop(result);
			close();
		} catch (err: unknown) {
			setFailure({
				src: imageSrc,
				message: err instanceof Error ? err.message : t('imageCrop.cropError'),
			});
		} finally {
			setBusy(false);
		}
	};

	return (
		<DialogLayout
			rootRef={rootRef}
			variant='floating'
			border={false}
			shadow='none'
			className={cn(styles.panel, className)}
			style={style}
			onClick={onClick}
			{...rest}
			onClose={close}
			overlay={{
				open,
				onOpenChange,
				'aria-labelledby': titleId,
			}}
		>
			<div className={styles.container}>
				<header className={styles.header}>
					<Title level={3} id={titleId}>
						{title ?? t('imageCrop.title')}
					</Title>
					<Text
						as='p'
						size='sm'
						color='muted'
					>
						{t('imageCrop.hint')}
					</Text>
				</header>
				<main className={styles.content}>
					<div
						ref={stageRef}
						className={styles.stage}
						style={{
							['--altum-image-crop-size' as string]: `${cropSize}px`,
						}}
					>
						{error && (
							<div className={cn(styles.status, styles.error)} role='alert'>
								{error}
							</div>
						)}
						<div className={styles.viewport}>
							{open && imageSrc && (
								<div
									className={styles.imageLayer}
									data-loading={natural ? undefined : ''}
									onPointerDown={startPanDrag}
								>
									<img
										ref={assignImage}
										alt=''
										className={styles.image}
										crossOrigin={crossOriginForCanvas(imageSrc)}
										draggable={false}
										onLoad={handleImageEvent}
										onError={handleImageEvent}
										src={imageSrc}
									/>
								</div>
							)}
							{natural && (
								<div className={styles.cropFrame} data-shape={shape} />
							)}
							{!imageSrc && !error && (
								<div className={styles.status}>
									{t('imageCrop.choose')}
								</div>
							)}
						</div>
						{natural && (
							<div className={styles.handleLayer}>
								{HANDLES.map((corner) => (
									<div
										key={corner}
										role='slider'
										tabIndex={0}
										data-corner={corner}
										className={styles.handle}
										aria-label={t('imageCrop.scaleHandle', {corner})}
										aria-valuemin={MIN_ZOOM}
										aria-valuemax={MAX_ZOOM}
										onPointerDown={startScaleDrag}
										onKeyDown={handleScaleKeyDown}
									/>
								))}
							</div>
						)}
					</div>
				</main>
				<footer className={styles.footer}>
					<Button
						variant='secondary'
						size='sm'
						onClick={close}
						disabled={busy}
					>
						{cancelLabel ?? t('imageCrop.cancel')}
					</Button>
					<Button
						variant='primary'
						size='sm'
						onClick={handleConfirm}
						disabled={busy || !natural}
						loading={busy}
					>
						{confirmLabel ?? t('imageCrop.confirm')}
					</Button>
				</footer>
			</div>
		</DialogLayout>
	);
}
