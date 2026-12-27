import type {ChangeEvent, KeyboardEvent, MutableRefObject, Ref} from 'react';
import type {ListboxOption} from '../../../core/utils/listboxOptions';
import {handleListHighlightKeyDown} from '../../../core/utils/keyboard';
import {FilterBar} from '../FilterBar/FilterBar';
import {Listbox, type ListboxHandle, type ListboxProps} from '../../Listbox/Listbox';

export type PopoverListProps<T extends ListboxOption> = Omit<ListboxProps<T>, 'id' | 'controlRef'> & {
	id: string;
	controlRef: MutableRefObject<ListboxHandle | null>;
	filterable?: boolean;
	onFilterQueryChange: (query: string) => void;
	filterPlaceholder: string;
	filterInputRef?: Ref<HTMLInputElement>;
	filterAutoFocus?: boolean;
	filterRole?: 'combobox' | 'searchbox';
};

export function PopoverList<T extends ListboxOption>({
	id,
	controlRef,
	filterable = false,
	filterQuery = '',
	onFilterQueryChange,
	filterPlaceholder,
	filterInputRef,
	filterAutoFocus = false,
	filterRole = 'searchbox',
	activeDescendantTargetId,
	...listboxProps
}: PopoverListProps<T>) {
	const filterId = `${id}-filter`;
	const onFilterChange = (event: ChangeEvent<HTMLInputElement>) => {
		onFilterQueryChange(event.target.value);
	};
	const onFilterKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
		const listbox = controlRef.current;
		if (!listbox) return;
		handleListHighlightKeyDown(event, {
			onNext: () => listbox.moveHighlight('next'),
			onPrev: () => listbox.moveHighlight('prev'),
			onFirst: () => listbox.moveHighlight('first'),
			onLast: () => listbox.moveHighlight('last'),
			onSelect: () => listbox.selectHighlighted(true),
		});
	};

	return (
		<>
			{filterable ? (
				<FilterBar
					id={filterId}
					inputRef={filterInputRef}
					placeholder={filterPlaceholder}
					value={filterQuery}
					role={filterRole}
					controls={id}
					autoFocus={filterAutoFocus}
					onChange={onFilterChange}
					onKeyDown={onFilterKeyDown}
				/>
			) : null}
			<Listbox
				{...listboxProps}
				controlRef={controlRef}
				id={id}
				filterQuery={filterQuery}
				activeDescendantTargetId={filterable ? filterId : activeDescendantTargetId}
			/>
		</>
	);
}
