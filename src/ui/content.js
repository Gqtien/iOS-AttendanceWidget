import { HOUR_MS } from "../settings";
import { COLORS } from "./style";

function formatHours(minutes) {
	const hours = Math.floor(minutes / 60);
	const rest = Math.floor(minutes % 60);
	return `${hours}h${String(rest).padStart(2, "0")}`;
}

function formatGap(minutes) {
	const hours = Math.trunc(minutes / 60);
	if (hours > 0) {
		return `${hours}h ahead`;
	}
	if (hours < 0) {
		return `${-hours}h behind`;
	}
	return "On track";
}

function totalMinutes(days) {
	let total = 0;
	for (const day of days) {
		total += day.doneMinutes;
	}
	return total;
}

export function notice({ needsLogin, needsUpdate }) {
	if (needsLogin) {
		return {
			percent: 0,
			symbol: "lock.fill",
			caption: ["Login"],
			title: "Login needed",
			detail: "Tap to sign in",
		};
	}
	if (needsUpdate) {
		return {
			percent: 0,
			symbol: "arrow.down",
			caption: ["Update"],
			title: "Update needed",
			detail: "Site has changed",
		};
	}
	return {
		percent: 0,
		symbol: "wifi.slash",
		caption: ["Offline"],
		title: "Site unavailable",
		detail: "Retrying soon",
	};
}

export function monthStat(month) {
	const caption = ["Monthly", "attendance"];
	if (!month) {
		return {
			percent: 0,
			symbol: "cup.and.saucer.fill",
			color: COLORS.strong,
			caption,
			detail: "No target",
		};
	}

	const percent = month.targetMinutes ? Math.floor((month.doneMinutes / month.targetMinutes) * 100) : 100;
	const doneHours = Math.floor(month.doneMinutes / 60);
	const targetHours = Math.floor(month.targetMinutes / 60);

	return {
		percent,
		color: percent >= 100 ? COLORS.good : COLORS.accent,
		value: `${percent} %`,
		caption,
		detail: `${doneHours}h / ${targetHours}h`,
	};
}

export function badgeStat(badge) {
	const caption = ["Badge", "time left"];
	if (!badge) {
		return {
			percent: 0,
			symbol: "zzz",
			color: COLORS.strong,
			caption,
			detail: "Inactive",
		};
	}

	const { expiresAt, validityMs } = badge;

	const timeLeft = expiresAt - Date.now();
	const clock = new Date(expiresAt).toTimeString().slice(0, 5);

	return {
		percent: (timeLeft / validityMs) * 100,
		color: timeLeft < HOUR_MS ? COLORS.warning : COLORS.good,
		endsAt: expiresAt,
		caption,
		detail: `Until ${clock}`,
	};
}

export function pickStat(month, badge) {
	const choice = args.widgetParameter?.trim().toLowerCase();
	if (choice?.startsWith("m")) {
		return month;
	}
	if (choice?.startsWith("b") || badge.endsAt) {
		return badge;
	}
	return month;
}

function formatNeed(month, days, today) {
	if (!month) {
		return "No target";
	}

	const minutesLeft = month.targetMinutes - totalMinutes(days);
	if (minutesLeft < 1) {
		return "Goal reached";
	}

	const workdaysLeft = days.slice(today - 1).filter((day) => day.isWorkday).length;
	if (workdaysLeft < 2) {
		return `${formatHours(minutesLeft)} left`;
	}

	const doneBeforeToday = totalMinutes(days.slice(0, today - 1));
	const perDay = (month.targetMinutes - doneBeforeToday) / workdaysLeft;
	return `Need ${formatHours(Math.ceil(perDay))} a day`;
}

function dayStat(name, day, isToday) {
	if (!day) {
		return { name, isToday, percent: 0, value: "-" };
	}

	return {
		name,
		isToday,
		percent: (day.doneMinutes / (7 * 60)) * 100,
		value: formatHours(day.doneMinutes),
	};
}

export function weekStat({ month, days, updatedAt }) {
	const now = new Date(updatedAt);
	const today = now.getDate();
	const weekday = now.getDay() || 7;
	const monday = today - weekday + 1;
	const untilToday = days.slice(0, today);
	const thisWeek = untilToday.slice(-weekday);

	return {
		caption: ["This week"],
		detail: formatNeed(month, days, today),
		value: formatHours(totalMinutes(thisWeek)),
		days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((name, index) => {
			const date = monday + index;
			return dayStat(name, untilToday[date - 1], date === today);
		}),
	};
}

export function chartStat({ month, days, updatedAt }) {
	const now = new Date(updatedAt);
	const today = now.getDate();
	const monthName = now.toLocaleDateString("en", { month: "long" });
	const shortName = now.toLocaleDateString("en", { month: "short" });

	const targetMinutes = month?.targetMinutes ?? 0;
	const dailyMinutes = targetMinutes / days.filter((day) => day.isWorkday).length;
	const goal = [0];
	const done = [0];
	for (const day of days) {
		const dayGoal = day.isWorkday ? dailyMinutes : 0;
		goal.push(goal.at(-1) + dayGoal);
		done.push(done.at(-1) + day.doneMinutes);
	}

	let detail = "No target";
	let value = formatHours(done[today]);
	if (month) {
		const yesterdayGap = done[today - 1] - goal[today - 1];
		const todayGap = done[today] - goal[today];
		detail = `Goal ${Math.floor(targetMinutes / 60)}h`;
		value = formatGap(Math.max(yesterdayGap, todayGap));
	}

	return {
		caption: [monthName],
		detail,
		value,
		dates: [`${shortName} 1`, `${shortName} ${days.length}`],
		elapsedDays: today - 1 + now.getHours() / 24,
		goal,
		done: done.slice(0, today + 1),
	};
}
