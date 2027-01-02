import { CACHE_FILE, CACHE_TTL_MS, SESSION_COOKIE, SESSION_KEY } from "../settings";

const fm = FileManager.local();
const scriptFm = fm.isFileStoredIniCloud(module.filename) ? FileManager.iCloud() : fm;
const cachePath = fm.joinPath(fm.cacheDirectory(), CACHE_FILE);

export function hasSession() {
	return SESSION_COOKIE in readCookies();
}

export function readCookies() {
	if (Keychain.contains(SESSION_KEY)) {
		return JSON.parse(Keychain.get(SESSION_KEY));
	}
	return {};
}

export function saveCookies(cookies) {
	const current = readCookies();
	for (const { name, value } of cookies) {
		current[name] = value;
	}
	Keychain.set(SESSION_KEY, JSON.stringify(current));
}

export function clearCookies() {
	if (Keychain.contains(SESSION_KEY)) {
		Keychain.remove(SESSION_KEY);
	}
}

export function readCache() {
	if (!fm.fileExists(cachePath)) {
		return null;
	}

	const data = JSON.parse(fm.readString(cachePath));
	if (Date.now() - data.updatedAt > CACHE_TTL_MS) {
		return null;
	}

	return data;
}

export function saveCache(data) {
	fm.writeString(cachePath, JSON.stringify(data));
}

export function saveScript(script) {
	scriptFm.writeString(module.filename, script);
}

export function scriptAge() {
	return Date.now() - scriptFm.modificationDate(module.filename);
}
