import { HOUR_MS } from "../src/settings";

const WORKDAYS = [2, 5, 6, 7, 8, 9, 12, 13, 14, 15, 16, 19, 20, 21, 22, 23, 26, 27, 28, 29, 30];
const HOURS = { 2: 3, 5: 6.5, 6: 4, 7: 7, 8: 5.5, 9: 4.25, 12: 6, 13: 5, 14: 7.5, 15: 4, 16: 2.5, 19: 7, 20: 5 };

export const PRESENCES = Object.entries(HOURS).map(([day, hours]) => presence(time(day, 9), time(day, 9 + hours)));

export function time(day, hour = 0) {
	return new Date(2026, 0, day).getTime() + hour * HOUR_MS;
}

function midnight(date) {
	return `new Date(${Date.UTC(2026, 0, date)})`;
}

export function presence(beginAt, endAt) {
	return `{beginAt:new Date(${beginAt}),savedAt:new Date(${endAt}),endAt:new Date(${endAt}),pings:[]}`;
}

export function openPresence(beginAt, savedAt = beginAt) {
	return `{beginAt:new Date(${beginAt}),savedAt:new Date(${savedAt}),endAt:null,pings:[{ttlMs:${4 * HOUR_MS}}]}`;
}

export function closure(beginAt, endAt) {
	return `{beginAt:new Date(${beginAt}),endAt:new Date(${endAt})}`;
}

export function absence(first, last) {
	return `{beginDate:${midnight(first)},endDate:${midnight(last)}}`;
}

export function january({ presences = [], closures = [], absences = [] }) {
	const history = `history:{presences:[${presences}],locations:[],closures:[${closures}],absences:[${absences}]}`;
	return `${history},calendar:{year:2026,monthIndex:0,workdays:[${WORKDAYS.map(midnight)}]}`;
}
