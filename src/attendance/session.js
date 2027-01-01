import { DASHBOARD_URL } from "../settings";
import { isReadable, parseBadge, parseMonth } from "./parse";
import { hasSession, readCache, readCookies, saveCache, saveCookies } from "./storage";

function cookieHeader() {
	return Object.entries(readCookies())
		.map((entry) => entry.join("="))
		.join("; ");
}

export async function send(url) {
	const request = new Request(url);
	request.timeoutInterval = 10;
	request.headers = { Cookie: cookieHeader() };

	let redirect = null;
	request.onRedirect = (target) => {
		redirect = target.url;
		return null;
	};

	const data = await request.load();
	const { statusCode, cookies } = request.response;
	if (statusCode >= 400) {
		throw new Error(`${url} => ${statusCode}`);
	}
	if (cookies) {
		saveCookies(cookies);
	}

	return { redirect, body: data?.toRawString() ?? "" };
}

export async function load() {
	if (!hasSession()) {
		return { needsLogin: true };
	}

	try {
		const { redirect, body } = await send(DASHBOARD_URL);
		if (redirect) {
			return { needsLogin: true };
		}
		if (!isReadable(body)) {
			return { needsUpdate: true };
		}

		const data = {
			month: parseMonth(body),
			badge: parseBadge(body),
			updatedAt: Date.now(),
		};
		saveCache(data);
		return data;
	} catch (error) {
		console.error(error);
		return readCache() ?? {};
	}
}
