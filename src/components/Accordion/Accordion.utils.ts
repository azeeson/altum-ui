type AccordionOptions = {
	groupId: string;
	multiple: boolean;
	defaultOpenIds?: string[];
	onOpenChange?: (ids: string[]) => void;
};

type AccordionState = {
	initialOpen: ReadonlySet<string>;
	previousMultiple: boolean;
	lastOpen: string | null;
};

const accordionStates = new WeakMap<HTMLElement, AccordionState>();

function accordionItems(root: HTMLElement): HTMLDetailsElement[] {
	return Array.from(root.querySelectorAll<HTMLDetailsElement>(':scope > details[data-accordion-item]'));
}

function openAccordionIds(root: HTMLElement): string[] {
	return accordionItems(root)
		.filter((item) => item.open && !item.hasAttribute('data-disabled'))
		.map((item) => item.dataset.value ?? '');
}

export function attachAccordion(root: HTMLElement, {
	groupId,
	multiple,
	defaultOpenIds,
	onOpenChange,
}: AccordionOptions) {
	let state = accordionStates.get(root);
	if (!state) {
		state = {
			initialOpen: new Set(multiple ? defaultOpenIds : defaultOpenIds?.slice(-1)),
			previousMultiple: multiple,
			lastOpen: null,
		};
		accordionStates.set(root, state);
	}

	const publish = () => {
		const ids = openAccordionIds(root);
		const signature = JSON.stringify(ids);
		if (signature === state.lastOpen) return;
		state.lastOpen = signature;
		onOpenChange?.(ids);
	};

	const items = accordionItems(root);
	const initialized = state.lastOpen !== null;
	const toSingle = initialized && state.previousMultiple && !multiple;
	const keepOpen = toSingle
		? items.find((item) => item.open && !item.hasAttribute('data-disabled')) ?? null
		: null;
	state.previousMultiple = multiple;
	for (const item of items) {
		if (multiple) item.removeAttribute('name');
		else item.setAttribute('name', groupId);
		if (!initialized && state.initialOpen.has(item.dataset.value ?? '') && !item.hasAttribute('data-disabled')) {
			item.open = true;
		}
		if (item.hasAttribute('data-disabled')) item.open = false;
	}
	if (toSingle) {
		for (const item of items) item.open = item === keepOpen;
	}
	if (initialized) publish();
	else state.lastOpen = JSON.stringify(openAccordionIds(root));

	const onToggle = (event: Event) => {
		const item = event.target;
		if (!(item instanceof HTMLDetailsElement) || item.parentElement !== root || !item.hasAttribute('data-accordion-item')) return;
		publish();
	};
	root.addEventListener('toggle', onToggle, true);
	return () => root.removeEventListener('toggle', onToggle, true);
}
