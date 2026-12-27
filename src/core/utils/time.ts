const isClock = (hours: number, minutes: number) => (
	Number.isInteger(hours)
	&& Number.isInteger(minutes)
	&& hours >= 0 && hours <= 23
	&& minutes >= 0 && minutes <= 59
);

export function parseTimeDigits(digits: string) {
	if (digits.length !== 4) return;
	const hours = +digits.slice(0, 2);
	const minutes = +digits.slice(2);
	return isClock(hours, minutes) ? {
		hours,
		minutes,
	} : undefined;
}

export function parseTimeValue(value: string) {
	const [hours, minutes] = value.split(':').map(Number);
	return isClock(hours, minutes) ? {
		hours,
		minutes,
	} : null;
}

export const formatTimeDigits = (value: string) => value.replace(/\D/g, '');
