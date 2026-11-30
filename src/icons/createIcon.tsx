import {type FC, type ReactNode} from 'react';
import {IconBase, type IconProps} from './IconBase';

type IconPath = string | readonly string[];

function pathNodes(path: IconPath): ReactNode {
	if (typeof path === 'string') {
		return <path d={path} />;
	}

	return path.map((pathD, index) => (
		<path key={index} d={pathD} />
	));
}

/**
 * Иконка из path-данных одного модуля, чтобы отдельный импорт вырезал остальные.
 * Путь по умолчанию идёт в `d` до props: потребительский `d` его перекрывает.
 * `transform` вешается на внутренний `<g>`, только если в props нет ключа `d`
 * (явный `d={undefined}` зеркало убирает). Не на корневой `<svg>` и не в `style`,
 * поэтому внешний `style.transform` зеркало не затирает.
 * @param path - один контур или несколько.
 * @param transform - SVG-transform внутреннего `<g>` (отражение, не поворот корня).
 */
export function icon(path: IconPath, transform?: string): FC<IconProps> {
	if (transform === undefined) {
		const Icon: FC<IconProps> = (props) => <IconBase d={path} {...props} />;
		return Icon;
	}

	const Icon: FC<IconProps> = (props) => {
		const {d, children, ...rest} = props;
		return (
			<IconBase
				d={d}
				{...rest}
			>
				{!('d' in props)
					? (
						<g transform={transform}>
							{pathNodes(path)}
						</g>
					)
					: null}
				{children}
			</IconBase>
		);
	};

	return Icon;
}
