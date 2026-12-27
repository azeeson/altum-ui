import {createContext, useContext} from 'react';
import {useRequiredContext} from '../../hooks/useRequiredContext';
import type {FieldLabelPosition} from '../../types';
import type {Theme} from './ThemeProvider.types';

export interface ThemeContextProps {
	theme: Theme;
	setTheme: (theme: Theme) => void;
	toggleTheme: () => void;
	labelPosition: FieldLabelPosition;
}

export const ThemeContext = createContext<ThemeContextProps | null>(null);

/**
 * Доступ к текущей теме и методам переключения.
 * Должен вызываться внутри {@link ThemeProvider}.
 */
export const useTheme = () => useRequiredContext(
	ThemeContext,
	'useTheme должен вызываться внутри ThemeProvider',
);

/** Контекст темы без обязательного провайдера: компоненты полей читают `labelPosition`. */
export const useThemeOptional = () => useContext(ThemeContext);
