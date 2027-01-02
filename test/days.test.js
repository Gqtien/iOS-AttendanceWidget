import { afterAll, beforeAll, expect, setSystemTime, test } from "bun:test";
import { parseDays } from "../src/attendance/parse";
import { absence, closure, january, openPresence, presence, time } from "./january";

beforeAll(() => {
	setSystemTime(time(21, 11));
});

afterAll(() => {
	setSystemTime();
});

function doneHours(html, date) {
	return parseDays(html)[date - 1].doneMinutes / 60;
}

function listWorkdays(html) {
	return parseDays(html).flatMap(({ isWorkday }, index) => (isWorkday ? index + 1 : []));
}

test("add hours of the same day", () => {
	const html = january({ presences: [presence(time(5, 9), time(5, 12)), presence(time(5, 14), time(5, 16.5))] });
	expect(doneHours(html, 5)).toBe(5.5);
	expect(doneHours(html, 6)).toBe(0);
});

test("count night on the day it began", () => {
	const html = january({ presences: [presence(time(5, 22), time(6, 3))] });
	expect(doneHours(html, 5)).toBe(5);
	expect(doneHours(html, 6)).toBe(0);
});

test("count active badge until now", () => {
	const html = january({ presences: [openPresence(time(21, 8), time(21, 10))] });
	expect(doneHours(html, 21)).toBe(3);
});

test("count ended badge until last tap", () => {
	const html = january({ presences: [openPresence(time(21, 2), time(21, 5))] });
	expect(doneHours(html, 21)).toBe(3);
});

test("skip weekends and holidays", () => {
	const html = january({});
	expect(parseDays(html)).toHaveLength(31);
	expect(listWorkdays(html).slice(0, 7)).toEqual([2, 5, 6, 7, 8, 9, 12]);
});

test("skip days when school is closed", () => {
	const html = january({ closures: [closure(time(1), time(12, 8)), closure(time(13, 14.7), time(13, 20.7))] });
	expect(listWorkdays(html).slice(0, 3)).toEqual([12, 13, 14]);
});

test("skip days and hours of an absence", () => {
	const html = january({
		absences: [absence(5, 9)],
		presences: [presence(time(9, 9), time(9, 12)), presence(time(12, 9), time(12, 12))],
	});
	expect(listWorkdays(html).slice(0, 3)).toEqual([2, 12, 13]);
	expect(doneHours(html, 9)).toBe(0);
	expect(doneHours(html, 12)).toBe(3);
});

test("no days when page has changed", () => {
	expect(parseDays("presences:[]")).toBeNull();
});

test("ignore dates after the calendar", () => {
	const html = `${january({})},internships:[${closure(time(5), time(9))}]`;
	expect(listWorkdays(html).slice(0, 3)).toEqual([2, 5, 6]);
});
