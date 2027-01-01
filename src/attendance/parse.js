function toMinutes(time) {
	const [hours, minutes] = time.split(":").map(Number);
	return hours * 60 + minutes;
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

export function isReadable(html) {
	// matches the no target sentence
	const month = parseMonth(html) || /requise pour ce mois-ci|required for this month/.test(html);
	// no presence or at least one properly formatted
	const badge = html.includes("presences:[]") || /savedAt:new Date\(\d+\),endAt:[^\]]*ttlMs:/.test(html);
	return month && badge;
}
