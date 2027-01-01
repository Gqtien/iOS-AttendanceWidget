import signedInPage from "../assets/signed-in.html" with { type: "text" };
import { SITE } from "../settings";
import { send } from "./session";
import { clearCookies } from "./storage";

const LOGIN_URL = `${SITE}/api/auth`;
const CALLBACK_URL = `${SITE}/api/auth/callback`;

async function askSignIn(authorizeUrl) {
	const page = new WebView();
	let callback = null;

	page.shouldAllowRequest = ({ url }) => {
		if (!url.startsWith(CALLBACK_URL)) {
			return true;
		}

		callback = url;
		page.loadHTML(signedInPage).catch(() => null);
		return false;
	};

	await page.loadURL(authorizeUrl).catch(() => null);
	if (!callback) {
		await page.present();
	}

	return callback;
}

export async function signIn() {
	clearCookies();

	const { redirect } = await send(LOGIN_URL);
	const callback = await askSignIn(redirect);
	if (callback) {
		await send(callback);
	}
}
