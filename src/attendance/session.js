import { DASHBOARD_URL, SITE } from "../settings";
import { signIn } from "./login";
import { isReadable, parseBadge, parseDays, parseMonth } from "./parse";
import { send } from "./request";
import { readCache, readCookies, saveCache } from "./storage";

async function openAttendance(cookies) {
	if (!cookies) {
		return null;
	}

	const { redirect, body } = await send(DASHBOARD_URL, cookies);
	if (redirect) {
		return null;
	}
	return body;
}

export async function load() {
	try {
		let body = await openAttendance(readCookies(SITE));
		if (!body) {
			// Attendance session expired
			const cookies = await signIn();
			body = await openAttendance(cookies);
		}

		if (!body) {
			// Intra session expired
			return { needsLogin: true };
		}
		if (!isReadable(body)) {
			// Attendance page changed
			return { needsUpdate: true };
		}

		const data = {
			month: parseMonth(body),
			badge: parseBadge(body),
			days: parseDays(body),
			updatedAt: Date.now(),
		};
		saveCache(data);
		return data;
	} catch (error) {
		console.error(error);
		return readCache() ?? {};
	}
}
