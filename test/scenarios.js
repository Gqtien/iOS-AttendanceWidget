import { StudentPhone } from "./phone";

export async function signedIn(now) {
	const phone = new StudentPhone(now);
	await phone.openApp();
	return phone;
}

export async function badgedFor(duration) {
	const phone = await signedIn();
	phone.badgeIn();
	await phone.wait(duration);
	return phone;
}

async function badgeEnded() {
	const phone = await badgedFor("1h20m");
	phone.badgeOut();
	return phone;
}

async function offline() {
	const phone = await badgedFor("1h20m");
	await phone.addWidget("small");
	phone.goOffline();
	await phone.wait("2h");
	return phone;
}

async function siteDown() {
	const phone = await signedIn();
	phone.goOffline();
	return phone;
}

async function withMonth(month) {
	const phone = await badgedFor("1h20m");
	phone.month = month;
	return phone;
}

async function unreadableBadge() {
	const phone = await badgedFor("1h20m");
	phone.presence = phone.presence.replace("endAt", "endedAt");
	return phone;
}

export default {
	"Active badge": () => badgedFor("1h20m"),
	"Less than 1h": () => badgedFor("3h20m"),
	"No badge": signedIn,
	"Badge ended": badgeEnded,
	"Not logged in": () => new StudentPhone(),
	Offline: offline,
	"Site down": siteDown,
	"Month done": () => withMonth("<span>67:15</span> <span>/</span> <span>63:00</span>"),
	"No target": () => withMonth("No attendance required for this month"),
	"Unreadable month": () => withMonth("67h15 / 91h00"),
	"Unreadable badge": unreadableBadge,
};
