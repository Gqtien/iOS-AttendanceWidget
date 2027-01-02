import signedInPage from "../assets/signed-in.html" with { type: "text" };
import { SITE } from "../settings";
import { send } from "./request";
import { readCookies, saveCookies } from "./storage";

const LOGIN_URL = `${SITE}/api/auth`;
const CALLBACK_URL = `${SITE}/api/auth/callback`;

function isCallback(url) {
	return url?.startsWith(CALLBACK_URL);
}

async function askSignIn(authorizeUrl) {
	const page = new WebView();
	let callback = null;

	page.shouldAllowRequest = ({ url }) => {
		if (!isCallback(url)) {
			return true;
		}

		callback = url;
		page.loadHTML(signedInPage).catch(() => null);
		return false;
	};

	await page.loadURL(authorizeUrl).catch(() => null);
	await page.present();

	// can't get cookies from a WebView so get them from the intra
	const { cookies } = await send(authorizeUrl);
	return { redirect: callback, cookies };
}

export async function signIn() {
	const login = await send(LOGIN_URL);
	const authorizeUrl = login.redirect;

	let intra = await send(authorizeUrl, readCookies(authorizeUrl));
	if (!isCallback(intra.redirect) && config.runsInApp) {
		intra = await askSignIn(authorizeUrl);
	}
	if (!isCallback(intra.redirect)) {
		return null;
	}

	const session = await send(intra.redirect, login.cookies);
	saveCookies(authorizeUrl, intra.cookies);
	saveCookies(SITE, session.cookies);
	return session.cookies;
}
