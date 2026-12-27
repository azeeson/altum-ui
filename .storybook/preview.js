import React, {useEffect} from 'react';
import {ThemeProvider} from '../src/components/ThemeProvider/ThemeProvider';
import {NotificationProvider} from '../src/components/Notification/toast';
import {ThemedDocsContainer} from './ThemedDocsContainer';
import {normalizeTheme, readStoredTheme, writeStoredTheme} from './themeStorage';
import './preview.css';
import './docsFullPage.css';

const storedTheme = readStoredTheme();

export const parameters = {
	actions: {argTypesRegex: '^on[A-Z].*'},
	controls: {
		expanded: true,
		matchers: {
			color: /(background|color)$/i,
			date: /Date$/i,
		},
	},
	docs: {
		toc: true,
		container: ThemedDocsContainer,
		/**
		 * `dynamic` прогоняет отрендеренное дерево через react-element-to-jsx-string
		 * (formatComplexDataStructure). На пропах вроде ReactNode / callbacks /
		 * больших массивах UI может зависнуть на минуты. `code` показывает текст стори.
		 */
		source: {
			type: 'code',
			excludeDecorators: true,
		},
	},
	options: {
		storySort: (left, right) => {
			const sectionOrder = [
				'Playground',
				'Variants',
				'Compositions',
				'Edge cases',
				'Interaction',
			];
			const titleOrder = [
				'altum',
				[
					'About',
					'Components',
					'Mobile',
					'Common',
					'Internal',
					'Utilities',
					'Hooks',
					'Icons',
					'Examples',
					'Test',
				],
			];
			const compareTitles = (leftTitle, rightTitle) => {
				const leftParts = leftTitle.trim().split(/\s*\/\s*/);
				const rightParts = rightTitle.trim().split(/\s*\/\s*/);
				let order = titleOrder;
				let depth = 0;

				while (leftParts[depth] || rightParts[depth]) {
					if (!leftParts[depth]) return -1;
					if (!rightParts[depth]) return 1;
					if (leftParts[depth] !== rightParts[depth]) {
						const leftIndex = order.indexOf(leftParts[depth]);
						const rightIndex = order.indexOf(rightParts[depth]);
						if (leftIndex !== -1 || rightIndex !== -1) {
							return (leftIndex === -1 ? order.length : leftIndex)
								- (rightIndex === -1 ? order.length : rightIndex);
						}
						return leftParts[depth].localeCompare(rightParts[depth], 'ru', {
							numeric: true,
							sensitivity: 'accent',
						});
					}
					const index = order.indexOf(leftParts[depth]);
					order = index !== -1 && Array.isArray(order[index + 1])
						? order[index + 1]
						: [];
					depth += 1;
				}

				return 0;
			};
			const sectionRank = (name) => {
				const index = sectionOrder.indexOf(name.split(':')[0]);
				return index === -1 ? sectionOrder.length : index;
			};

			const titleComparison = compareTitles(left.title, right.title);
			if (titleComparison !== 0) return titleComparison;

			const sectionComparison = sectionRank(left.name) - sectionRank(right.name);
			if (sectionComparison !== 0) return sectionComparison;

			return left.name.localeCompare(right.name, 'ru', {
				numeric: true,
				sensitivity: 'accent',
			});
		},
	},
};

export const initialGlobals = {
	theme: storedTheme,
};

export const globalTypes = {
	theme: {
		name: 'Theme',
		description: 'Глобальная тема оформления (сохраняется в localStorage)',
		defaultValue: storedTheme,
		toolbar: {
			icon: 'circlehollow',
			items: [
				{
					value: 'light',
					title: 'Light',
					icon: 'circlehollow',
				},
				{
					value: 'dark',
					title: 'Dark',
					icon: 'circle',
				},
			],
			showName: true,
			dynamicTitle: true,
		},
	},
};

export const decorators = [
	(Story, context) => {
		const theme = normalizeTheme(context.globals?.theme ?? storedTheme);

		useEffect(() => {
			writeStoredTheme(theme);
		}, [theme]);

		return (
			<ThemeProvider
				key={theme}
				theme={theme}
				applyTo='document'
			>
				<NotificationProvider>
					<div style={{
						padding: '20px',
						minHeight: '100%',
						background: 'var(--altum-color-bg)',
						color: 'var(--altum-color-text)',
					}}
					>
						<Story />
					</div>
				</NotificationProvider>
			</ThemeProvider>
		);
	},
];
