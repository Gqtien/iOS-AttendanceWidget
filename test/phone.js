import { Phone, redirect } from "scriptable-kit";
import { DASHBOARD_URL, HOUR_MS, SCRIPT_URL, SITE } from "../src/settings";
import { january, openPresence, PRESENCES, time } from "./january";

const LOGIN_URL = `${SITE}/api/auth`;
const CALLBACK_URL = `${SITE}/api/auth/callback`;
const INTRA_URL = "https://api.intra.42.fr/oauth/authorize";
const SIGN_IN_URL = "https://signin.intra.42.fr/users/sign_in";
const SIGN_IN_PAGE = `<meta name="viewport" content="width=device-width"><a href="${CALLBACK_URL}">Sign in</a>`;

export class StudentPhone extends Phone {
	month = "<span>67:15</span> <span>/</span> <span>91:00</span>";
	presence = "";
	release = new Response(null, { status: 404 });
	isSignedIn = false;

	constructor(now = time(21, 10)) {
		super({
			now: new Date(now),
			site: {
				[LOGIN_URL]: redirect(INTRA_URL),
				[INTRA_URL]: (request) => this.intra(request),
				[SIGN_IN_URL]: SIGN_IN_PAGE,
				[CALLBACK_URL]: () => this.openSession(),
				[DASHBOARD_URL]: (request) => this.dashboard(request),
				[SCRIPT_URL]: () => this.release,
			},
			onPage: (page) => page.visit(CALLBACK_URL),
		});
	}

	intra({ cookies }) {
		if (this.isSignedIn && cookies.intra) {
			return redirect(CALLBACK_URL, cookies);
		}
		return redirect(SIGN_IN_URL, { intra: "test" });
	}

	openSession() {
		this.isSignedIn = true;
		return redirect("/me", { sessionEnd: this.now.getTime() + 24 * HOUR_MS });
	}

	dashboard({ cookies }) {
		const { sessionEnd = 0 } = cookies;
		if (this.now.getTime() > sessionEnd) {
			return redirect("/");
		}
		const history = january({ presences: [...PRESENCES, this.presence] });
		return `${this.month} presences:[${this.presence}] ${history}`;
	}

	badgeIn() {
		this.presence = openPresence(this.now.getTime());
	}

	badgeOut() {
		this.presence = this.presence.replace("endAt:null", `endAt:new Date(${this.now.getTime()})`);
	}
}
