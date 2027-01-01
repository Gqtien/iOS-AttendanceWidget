import { addColumn, addLine, addRingWithValue } from "../components";
import { COLORS, CONTENT_WIDTH, FONTS, RINGS } from "../style";

function addStats(body, stats) {
	const row = body.addStack();
	for (const stat of stats) {
		addColumn(row, stat, RINGS.rectangle);
	}
}

function addNotice(body, notice) {
	addRingWithValue(body, CONTENT_WIDTH, notice, RINGS.rectangle);
	body.addSpacer(RINGS.rectangle.gap);
	addLine(body, CONTENT_WIDTH, notice.title, COLORS.strong, FONTS.title);
}

export const rectangle = { addStats, addNotice };
