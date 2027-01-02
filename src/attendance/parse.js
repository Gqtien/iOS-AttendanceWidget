import { MINUTE_MS } from "../settings";

function toMinutes(time) {
	const [hours, minutes] = time.split(":").map(Number);
	return hours * 60 + minutes;
}

function matchNumbers(text, pattern) {
	return [...text.matchAll(pattern)].map((match) => match.slice(1).map(Number));
}

function isWithin(periods, time) {
	return periods.some(([begin, end]) => begin <= time && time <= end);
}

export function parseMonth(html) {
	// replaces html tags with spaces
	const text = html.replace(/<[^>]*>/g, " ");
	// matches done / target even with tags in between
	const match = text.match(/(\d+:\d+)\s*\/\s*(\d+:\d+)/);
	if (!match) {
		return null;
	}

	const [done, target] = match.slice(1);

	return {
		doneMinutes: toMinutes(done),
		targetMinutes: toMinutes(target),
	};
}

export function parseBadge(html) {
	// matches the actve presence
	const match = html.match(/savedAt:new Date\((\d+)\),endAt:null[^\]]*ttlMs:(\d+)/);
	if (!match) {
		return null;
	}

	const [lastBadgeAt, validityMs] = match.slice(1).map(Number);

	return {
		expiresAt: lastBadgeAt + validityMs,
		validityMs,
	};
}

function parseHistory(html) {
	// replaces dates with timestamps
	const text = html.replace(/new Date\((\d+)\)/g, "$1");
	// matches the history and the workdays of the month
	const match = text.match(/history:{(.*?)calendar:{.*?workdays:\[(.*?)\]/s);
	if (!match) {
		return null;
	}

	const [history, workdays] = match.slice(1);

	return {
		// matches presences even when endAt is null
		presences: matchNumbers(history, /beginAt:(\d+),savedAt:(\d+),endAt:(\d*)/g),
		// matches closures, presences have savedAt in between
		closures: matchNumbers(history, /beginAt:(\d+),endAt:(\d+)/g),
		// matches absences in full days
		absences: matchNumbers(history, /beginDate:(\d+),endDate:(\d+)/g),
		workdays: workdays.split(",").map(Number),
	};
}

function minutesByDay(presences, isActive) {
	const minutes = {};
	for (const [beginAt, savedAt, endAt] of presences) {
		const day = new Date(beginAt).toDateString();
		const openUntil = isActive ? Date.now() : savedAt;
		minutes[day] ??= 0;
		minutes[day] += ((endAt || openUntil) - beginAt) / MINUTE_MS;
	}
	return minutes;
}

export function parseDays(html) {
	const history = parseHistory(html);
	if (!history) {
		return null;
	}

	const { presences, closures, absences, workdays } = history;
	const now = new Date();
	const isActive = parseBadge(html)?.expiresAt > now;
	const minutes = minutesByDay(presences, isActive);
	const lastDate = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();

	const days = [];
	for (let date = 1; date <= lastDate; date++) {
		const midnight = Date.UTC(now.getFullYear(), now.getMonth(), date);
		const noon = new Date(now.getFullYear(), now.getMonth(), date, 12);
		const isAbsent = isWithin(absences, midnight);
		const isClosed = isWithin(closures, noon);

		days.push({
			isWorkday: workdays.includes(midnight) && !isAbsent && !isClosed,
			doneMinutes: isAbsent ? 0 : (minutes[noon.toDateString()] ?? 0),
		});
	}
	return days;
}

export function isReadable(html) {
	// matches the no target sentence
	const month = parseMonth(html) || /requise pour ce mois-ci|required for this month/.test(html);
	// no presence or at least one properly formatted
	const badge = html.includes("presences:[]") || /savedAt:new Date\(\d+\),endAt:[^\]]*ttlMs:/.test(html);
	return month && badge;
}
