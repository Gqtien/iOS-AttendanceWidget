import { expect, test } from "bun:test";
import { DASHBOARD_URL } from "../src/settings";
import { time } from "./january";
import { StudentPhone } from "./phone";
import scenarios, { badgedFor, signedIn } from "./scenarios";

const NEW_VERSION = `
	const widget = new ListWidget();
	widget.addText("New version");
	Script.setWidget(widget);
`;

test("display month and badge", async () => {
	const phone = await badgedFor("1h20m");
	const widget = await phone.addWidget("small");

	expect(widget).toShow("73 %");
	expect(widget).toShow("67h / 91h");
	expect(widget).toShow("2:40:00");
});

test("circle widget follows its parameter", async () => {
	const phone = await badgedFor("1h20m");
	const badge = await phone.addWidget("accessoryCircular");
	const month = await phone.addWidget("accessoryCircular", "month");

	expect(badge).toShow("2:40:00");
	expect(month).toShow("73 %");
});

test("badge expires after 4h", async () => {
	const phone = await badgedFor("3h");
	const widget = await phone.addWidget("small");
	expect(widget).toShow("1:00:00");

	await phone.wait("1h");
	expect(widget).toShow("Inactive");
});

test("stay inactive after badge out", async () => {
	const phone = await badgedFor("1h20m");
	const widget = await phone.addWidget("small");

	phone.badgeOut();
	await widget.tap();
	expect(widget).toShow("Inactive");
});

test("ask for login without session then login on tap", async () => {
	const phone = new StudentPhone();
	const widget = await phone.addWidget("small");
	expect(widget).toShow("Login needed");

	await widget.tap();
	expect(widget).toShow("73 %");
});

test("keep session after login", async () => {
	const phone = await signedIn();
	await phone.openApp();
	expect(phone.openedPages).toHaveLength(1);
});

test("tap loads the site only once", async () => {
	const phone = await signedIn();
	const widget = await phone.addWidget("small");
	const { length } = phone.requests;

	await widget.tap();
	expect(phone.requests).toHaveLength(length + 1);
});

test("keep last data offline for 12h", async () => {
	const phone = await signedIn();
	const widget = await phone.addWidget("small");

	phone.goOffline();
	await phone.wait("12h");
	expect(widget).toShow("73 %");

	await phone.wait("1h");
	expect(widget).toShow("Site unavailable");
});

test("accept month without target", async () => {
	const phone = await signedIn();
	phone.month = "Aucune présence requise pour ce mois-ci";
	expect(await phone.addWidget("small")).toShow("No target");
});

test.each(["Unreadable month", "Unreadable badge"])("ask for update: %s", async (title) => {
	const phone = await scenarios[title]();
	expect(await phone.addWidget("small")).toShow("Update needed");
});

test("update itself when site has changed", async () => {
	const phone = await scenarios["Unreadable month"]();
	const widget = await phone.addWidget("small");

	phone.release = NEW_VERSION;
	await widget.tap();
	await widget.tap();
	expect(widget).toShow("New version");
});

test("keep script when nothing is released", async () => {
	const phone = await scenarios["Unreadable month"]();
	const widget = await phone.addWidget("small");

	await widget.tap();
	await widget.tap();
	expect(widget).toShow("Update needed");
});

test("update itself once a day", async () => {
	const phone = await signedIn();
	const widget = await phone.addWidget("small");

	phone.release = NEW_VERSION;
	await phone.wait("23h");
	await widget.tap();
	expect(widget).toShow("73 %");

	await phone.wait("2h");
	await widget.tap();
	expect(widget).toShow("New version");
});

test("login again alone when session ends", async () => {
	const phone = await signedIn();
	const widget = await phone.addWidget("small");

	await phone.wait("25h");
	expect(widget).toShow("73 %");
	expect(phone.openedPages).toHaveLength(1);
});

test("inline widget shows badge then month", async () => {
	const phone = await badgedFor("3h");
	const widget = await phone.addWidget("accessoryInline");
	expect(widget).toShow("1:00:00");

	await phone.wait("1h");
	expect(widget).toShow("73 % · 67h / 91h");
});

test("tap on inline widget opens the site", async () => {
	const phone = await signedIn();
	const widget = await phone.addWidget("accessoryInline");

	await widget.tap();
	expect(phone.openedPages.at(-1)).toBe(DASHBOARD_URL);
});

test("inline widget accepts month without target", async () => {
	const phone = await signedIn();
	phone.month = "Aucune présence requise pour ce mois-ci";
	expect(await phone.addWidget("accessoryInline")).toShow("No target");
});

test("inline widget follows its parameter", async () => {
	const phone = await badgedFor("3h");
	const month = await phone.addWidget("accessoryInline", "month");
	const badge = await phone.addWidget("accessoryInline", "badge");
	expect(month).toShow("73 % · 67h / 91h");
	expect(badge).toShow("1:00:00");

	await phone.wait("1h");
	expect(badge).toShow("Inactive");
});

test("large widget compares month with goal", async () => {
	const phone = await signedIn();
	const widget = await phone.addWidget("large");
	expect(widget).toShow("10h ahead");

	phone.month = "<span>67:15</span> <span>/</span> <span>126:00</span>";
	await widget.tap();
	expect(widget).toShow("10h behind");
});

test("large widget works without history", async () => {
	const phone = await signedIn();
	phone.dashboard = () => `${phone.month} presences:[]`;
	const widget = await phone.addWidget("large");

	expect(widget).toShow("73 %");
	expect(widget).not.toShow("January");
});

test.each([
	["Jan 1", 1],
	["Jan 1", 3],
	["Jan 31", 29],
	["Jan 31", 31],
])("today takes the place of %s on day %i", async (date, day) => {
	const phone = await signedIn(time(day, 10));
	const widget = await phone.addWidget("large");

	expect(widget).toShow("Today");
	expect(widget).not.toShow(date);
});

test("on track before first workday", async () => {
	const phone = await signedIn(time(1, 10));
	expect(await phone.addWidget("large")).toShow("On track");
});

test("need is shared between workdays left", async () => {
	const phone = await signedIn(time(29, 10));
	const widget = await phone.addWidget("extraLargePortrait");
	expect(widget).toShow("Need 11h53 a day");

	await phone.wait("24h");
	expect(widget).toShow("23h45 left");
});

test("week goes from monday to sunday", async () => {
	const phone = await signedIn(time(11, 10));
	expect(await phone.addWidget("extraLargePortrait")).toShow("27h15");
});

test("inline widget shows month at 0 %", async () => {
	const phone = await signedIn();
	phone.month = "<span>00:00</span> <span>/</span> <span>140:00</span>";
	expect(await phone.addWidget("accessoryInline")).toShow("0 % · 0h / 140h");
});
