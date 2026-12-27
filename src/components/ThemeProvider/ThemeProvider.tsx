import type {
	Theme,
	ThemeDensity,
	ThemeProviderProps,
	ThemeShape,
} from './ThemeProvider.types';
export type {
	Theme,
	ThemeApplyTarget,
	ThemeDensity,
	ThemeProviderProps,
	ThemeShape,
} from './ThemeProvider.types';

import {useControlledStateWithCallback} from '../../hooks/useControlledState';
import {
	useEffect,
	useLayoutEffect,
	useMemo,
} from 'react';
import styles from './ThemeProvider.module.css';
import tokensCss from '../../styles/tokens.css';
import {injectCssRaw} from '../../core/utils/injectCss';
import {cn} from '../../core/utils/cn';
import {useJoinedRef} from '../../hooks/useJoinedRef';
import type {FieldLabelPosition} from '../../types';
import {ThemeContext, type ThemeContextProps} from './themeContext';
export {useTheme, useThemeOptional} from './themeContext';

injectCssRaw(tokensCss);

function syncDocumentTheme(
	theme?: Theme,
	labelPosition?: FieldLabelPosition,
	density?: ThemeDensity,
	shape?: ThemeShape,
): void {
	if (typeof document === 'undefined') return;
	for (const el of [document.documentElement, document.body]) {
		if (theme === undefined) {
			el.classList.remove(styles.themeProvider);
			if (el instanceof HTMLElement) {
				delete el.dataset.theme;
				delete el.dataset.labelPosition;
				delete el.dataset.density;
				delete el.dataset.shape;
			}
			continue;
		}
		el.classList.add(styles.themeProvider);
		if (el instanceof HTMLElement) {
			el.dataset.theme = theme;
			if (labelPosition && labelPosition !== 'floating') el.dataset.labelPosition = labelPosition;
			else delete el.dataset.labelPosition;
			if (density && density !== 'default') el.dataset.density = density;
			else delete el.dataset.density;
			if (shape && shape !== 'default') el.dataset.shape = shape;
			else delete el.dataset.shape;
		}
	}
}

/**
 * Корневой провайдер темы light/dark: CSS-переменные через `data-theme`.
 *
 * @component
 */
export const ThemeProvider = ({
	initialTheme = 'light',
	theme: themeProp,
	onThemeChange,
	labelPosition = 'floating',
	density = 'default',
	shape = 'default',
	applyTo = 'wrapper',
	children,
	className,
	rootRef,
	...rest
}: ThemeProviderProps) => {
	const [theme, setTheme] = useControlledStateWithCallback(themeProp, initialTheme, onThemeChange);
	const [rootNode, composedRootRef] = useJoinedRef(rootRef);

	const value = useMemo<ThemeContextProps>(() => ({
		theme,
		setTheme,
		toggleTheme: () => setTheme(theme === 'light' ? 'dark' : 'light'),
		labelPosition,
	}), [theme, setTheme, labelPosition]);

	useLayoutEffect(() => {
		if (applyTo !== 'document') return;
		syncDocumentTheme(theme, labelPosition, density, shape);
		return () => {
			syncDocumentTheme();
		};
	}, [
		applyTo,
		theme,
		labelPosition,
		density,
		shape
	]);

	useEffect(() => {
		const setModality = (mode: 'pointer' | 'keyboard') => {
			document.documentElement.dataset.focusModality = mode;
			if (rootNode.current) rootNode.current.dataset.focusModality = mode;
		};
		const onPointer = () => setModality('pointer');
		const onKey = (event: KeyboardEvent) => {
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			if ([
				'Tab',
				'ArrowUp',
				'ArrowDown',
				'ArrowLeft',
				'ArrowRight',
				'Enter',
				' ',
			].includes(event.key)) {
				setModality('keyboard');
			}
		};
		setModality('pointer');
		document.addEventListener('pointerdown', onPointer, {
			capture: true,
			passive: true,
		});
		document.addEventListener('keydown', onKey, {
			capture: true,
			passive: true,
		});
		return () => {
			document.removeEventListener('pointerdown', onPointer, true);
			document.removeEventListener('keydown', onKey, true);
		};
	}, [rootNode]);

	const themeOnWrapper = applyTo !== 'document';

	return (
		<ThemeContext.Provider value={value}>
			<div
				ref={composedRootRef}
				className={cn(themeOnWrapper && styles.themeProvider, className)}
				data-theme={themeOnWrapper ? theme : undefined}
				data-label-position={themeOnWrapper && labelPosition !== 'floating' ? labelPosition : undefined}
				data-density={themeOnWrapper && density !== 'default' ? density : undefined}
				data-shape={themeOnWrapper && shape !== 'default' ? shape : undefined}
				{...rest}
			>
				{children}
			</div>
		</ThemeContext.Provider>
	);
};
