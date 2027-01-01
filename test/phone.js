import { Phone, redirect } from "scriptable-kit";
import { DASHBOARD_URL, HOUR_MS, SCRIPT_URL, SESSION_COOKIE, SITE } from "../src/settings";

const LOGIN_URL = `${SITE}/api/auth`;
const CALLBACK_URL = `${SITE}/api/auth/callback`;
const INTRA_URL = "https://api.intra.42.fr/oauth/authorize";
const INTRA_PAGE = `<meta name="viewport" content="width=device-width"><a href="${CALLBACK_URL}">Sign in</a>`;

export class StudentPhone extends Phone {
	month = "<span>67:15</span> <span>/</span> <span>91:00</span>";
	presence = "";
	release = new Response(null, { status: 404 });

	constructor() {
		super({
			site: {
				[LOGIN_URL]: redirect(INTRA_URL),
				[INTRA_URL]: INTRA_PAGE,
				[CALLBACK_URL]: redirect("/me", { [SESSION_COOKIE]: "test" }),
				[DASHBOARD_URL]: (request) => this.dashboard(request),
				[SCRIPT_URL]: () => this.release,
			},
			onPage: (page) => page.visit(CALLBACK_URL),
		});
	}

	dashboard({ cookies }) {
		if (!cookies[SESSION_COOKIE]) {
			return redirect("/");
		}
		return `${this.month} presences:[${this.presence}]`;
	}

	badgeIn() {
		this.presence = `{savedAt:new Date(${this.now.getTime()}),endAt:null,pings:[{ttlMs:${4 * HOUR_MS}}]}`;
	}

	badgeOut() {
		this.presence = this.presence.replace("endAt:null", `endAt:new Date(${this.now.getTime()})`);
	}
}
