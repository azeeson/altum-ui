import {useRef, type KeyboardEvent, type MouseEvent} from 'react';
import {useControlledStateWithCallback} from '../../hooks/useControlledState';
import {getFormControlState} from '../../core/utils/form';
import {
	resolveSelectionNext,
	SELECTION_LIST_ATTR,
	SELECTION_ROOT_ATTR,
	type SelectionType,
} from './SelectionGroup.utils';

export type SelectionRootConfig<T extends string | number | readonly (string | number)[]> = {
	type?: SelectionType;
	value?: T;
	defaultValue?: T;
	onChangeValue?: (value: T) => void;
	resolveValue?: (itemValue: string, itemToken: string | null) => string | number | undefined;
	disabled?: boolean;
	readOnly?: boolean;
	orientation?: 'horizontal' | 'vertical';
	activateOnFocus?: boolean;
};

/**
 * Значение выбора в React. Пункты рисует вызывающий код, стрелки и клик читают DOM.
 *
 * @returns Значение, data-атрибуты и обработчики клика и стрелок.
 */
export function useSelectionRoot<T extends string | number | readonly (string | number)[] = string>({
	type = 'radio',
	value: controlledValue,
	defaultValue,
	onChangeValue,
	resolveValue,
	disabled = false,
	readOnly = false,
	orientation = 'horizontal',
	activateOnFocus = true,
}: SelectionRootConfig<T>) {
	const {isReadOnly, isInteractive: interactive} = getFormControlState({
		disabled,
		readOnly,
	});
	const fallback = (type === 'checkbox' ? [] : '') as T;
	const [value, setValueRaw] = useControlledStateWithCallback<T>(
		controlledValue,
		defaultValue ?? fallback,
		onChangeValue,
	);
	const valueRef = useRef(value);
	valueRef.current = value;

	const onClick = (event: MouseEvent<HTMLElement>) => {
		const next = resolveSelectionNext(event, {
			type,
			value: valueRef.current,
			interactive,
			resolveValue
		});
		if (next !== undefined) {
			valueRef.current = next;
			setValueRaw(next);
		}
	};
	const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		const next = resolveSelectionNext(event, {
			type,
			value: valueRef.current,
			interactive,
			resolveValue
		});
		if (next !== undefined) {
			valueRef.current = next;
			setValueRaw(next);
		}
	};

	return {
		value,
		isReadOnly,
		onClick,
		onKeyDown,
		dataProps: {
			[SELECTION_ROOT_ATTR]: '' as const,
			[SELECTION_LIST_ATTR]: '' as const,
			'data-selection-type': type,
			'data-orientation': orientation,
			'data-disabled': disabled ? '' as const : undefined,
			'data-readonly': isReadOnly ? '' as const : undefined,
			'data-activate-on-focus': activateOnFocus ? undefined : 'false' as const,
		},
	};
}
