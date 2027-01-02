import { addLine, addStatRing } from "../components";
import { addHeader } from "../sections/header";
import { addNoticeRing } from "../sections/notice";
import { COLORS, COLUMN_WIDTH, GAPS, RINGS, SMALL_WIDTH } from "../style";

function addStat(row, stat) {
	const column = addStatRing(row, stat, RINGS.homeScreen);
	addLine(column, COLUMN_WIDTH, stat.caption[1], COLORS.label);
	addLine(column, COLUMN_WIDTH, stat.detail, COLORS.muted);
}

function addStats(body, [month, badge], data) {
	addHeader(body, SMALL_WIDTH, data.updatedAt);
	body.addSpacer(GAPS.top);
	const row = body.addStack();
	addStat(row, month);
	addStat(row, badge);
	body.addSpacer(GAPS.bottom);
}

function addNotice(body, notice) {
	addHeader(body, SMALL_WIDTH);
	body.addSpacer(GAPS.top + 5);
	addNoticeRing(body, SMALL_WIDTH, notice);
	body.addSpacer(GAPS.bottom + 7);
}

export const small = { addStats, addNotice };
