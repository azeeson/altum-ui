const WHITESPACE = /\s/;

/**
 * Склеивает CSS-классы, отбрасывая falsy-значения.
 * Дубликаты токенов удаляются (последнее вхождение сохраняется).
 */
export function cn(...parts: Array<string | false | undefined | null>): string {
	if (parts.length <= 2) {
		const first = parts[0];
		const second = parts[1];
		if (!first && !second) return '';
		if (first && !second && !WHITESPACE.test(first)) return first;
		if (second && !first && !WHITESPACE.test(second)) return second;
		if (first && second && !WHITESPACE.test(first) && !WHITESPACE.test(second)) {
			return first === second ? second : `${first} ${second}`;
		}
	}

	const tokens = new Set<string>();
	for (const part of parts) {
		if (!part) continue;
		for (const token of part.split(/\s+/)) {
			if (!token) continue;
			tokens.delete(token);
			tokens.add(token);
		}
	}
	return Array.from(tokens).join(' ');
}
