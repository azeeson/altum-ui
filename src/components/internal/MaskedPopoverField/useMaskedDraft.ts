import {
	useCallback,
	useState,
	type Dispatch,
	type SetStateAction,
} from 'react';

export interface MaskedDraft {
	digits: string;
	setDigits: Dispatch<SetStateAction<string>>;
	startEditing: () => void;
	finishEditing: () => void;
}

export interface RejectedMaskedDraft extends MaskedDraft {
	rejectedDigits: string | null;
	reject: (digits: string) => void;
	clearRejected: () => void;
}

interface DraftState {
	editing: boolean;
	digits: string;
	syncedFrom: string | null;
}

export function useMaskedDraft(committed: string): MaskedDraft {
	const [state, setState] = useState<DraftState>({
		editing: false,
		digits: committed,
		syncedFrom: null,
	});
	const [prevCommitted, setPrevCommitted] = useState(committed);

	if (prevCommitted !== committed) {
		setPrevCommitted(committed);
		if (!state.editing && (state.digits !== committed || state.syncedFrom !== null)) {
			setState({
				editing: false,
				digits: committed,
				syncedFrom: null,
			});
		}
	}

	const setDigits = useCallback<Dispatch<SetStateAction<string>>>((next) => {
		setState((current) => {
			const active = current.editing || current.syncedFrom === committed;
			const base = active ? current.digits : committed;
			return {
				editing: current.editing,
				digits: typeof next === 'function' ? next(base) : next,
				syncedFrom: committed,
			};
		});
	}, [committed]);
	const startEditing = useCallback(() => {
		setState((current) => {
			if (current.editing) return current;
			const keepPending = current.syncedFrom === committed;
			return {
				editing: true,
				digits: keepPending ? current.digits : committed,
				syncedFrom: keepPending ? current.syncedFrom : null,
			};
		});
	}, [committed]);
	const finishEditing = useCallback(() => {
		setState((current) => (
			current.editing || current.syncedFrom !== null
				? {
					editing: false,
					digits: committed,
					syncedFrom: null,
				}
				: current
		));
	}, [committed]);

	return {
		digits: state.editing ? state.digits : committed,
		setDigits,
		startEditing,
		finishEditing,
	};
}

export function useRejectedMaskedDraft(committed: string): RejectedMaskedDraft {
	const draft = useMaskedDraft(committed);
	const [rejected, setRejected] = useState<{
		digits: string;
		baseline: string;
	} | null>(null);
	const rejectedDigits = rejected?.baseline === committed ? rejected.digits : null;
	if (rejected && !rejectedDigits) setRejected(null);
	const reject = useCallback((digits: string) => {
		setRejected((current) => (
			current?.digits === digits && current.baseline === committed
				? current
				: {
					digits,
					baseline: committed,
				}
		));
	}, [committed]);
	const clearRejected = useCallback(() => setRejected(null), []);
	return {
		...draft,
		rejectedDigits,
		reject,
		clearRejected,
	};
}
