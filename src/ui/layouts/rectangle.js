import { addLine, addRingWithValue, addStatRing } from "../components";
import { COLORS, FONTS, RINGS, SMALL_WIDTH } from "../style";

function addStats(body, [month, badge]) {
	const row = body.addStack();
	addStatRing(row, month, RINGS.rectangle);
	addStatRing(row, badge, RINGS.rectangle);
}

function addNotice(body, notice) {
	addRingWithValue(body, SMALL_WIDTH, notice, RINGS.rectangle);
	body.addSpacer(RINGS.rectangle.gap);
	addLine(body, SMALL_WIDTH, notice.title, COLORS.strong, FONTS.title);
}

export const rectangle = { addStats, addNotice };
