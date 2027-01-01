import { addCell, addRing, addText, addValue } from "../components";
import { COLORS, FONTS, RINGS } from "../style";

function pickStat([month, badge]) {
	const choice = args.widgetParameter?.trim().toLowerCase();
	if (choice?.startsWith("m")) {
		return month;
	}
	if (choice?.startsWith("b") || badge.endsAt) {
		return badge;
	}
	return month;
}

function addCircle(body, stat) {
	const size = RINGS.circle;
	const ring = addRing(body, stat.percent, size);
	const lines = ring.addStack();
	lines.layoutVertically();
	addValue(lines, stat, size);

	const label = addCell(lines, size.valueWidth, 11);
	addText(label, stat.caption[0], COLORS.label, FONTS.label);
	lines.addSpacer(2);
}

function addStats(body, stats) {
	addCircle(body, pickStat(stats));
}

export const circle = { addStats, addNotice: addCircle };
