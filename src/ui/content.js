import { HOUR_MS } from "../settings";
import { COLORS } from "./style";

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
			value: "-",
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
