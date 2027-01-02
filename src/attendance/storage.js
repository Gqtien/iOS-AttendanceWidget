import { CACHE_FILE, CACHE_TTL_MS } from "../settings";

const fm = FileManager.local();
const scriptFm = fm.isFileStoredIniCloud(module.filename) ? FileManager.iCloud() : fm;
const cachePath = fm.joinPath(fm.cacheDirectory(), CACHE_FILE);

function siteOf(url) {
	return url.split("/", 3).join("/");
}

export function readCookies(url) {
	const site = siteOf(url);
	if (Keychain.contains(site)) {
		return Keychain.get(site);
	}
	return null;
}

export function saveCookies(url, cookies) {
	Keychain.set(siteOf(url), cookies);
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
