import { addStatBar } from "../components";
import { addChart } from "../sections/chart";
import { addHeader } from "../sections/header";
import { addNotice } from "../sections/notice";
import { addWeek } from "../sections/week";
import { WIDE_WIDTH } from "../style";

const COLUMN_GAP = 32;
const WIDTH = 2 * WIDE_WIDTH + COLUMN_GAP;

function addStats(body, [month, badge], data) {
	body.addSpacer();
	addHeader(body, WIDTH, data.updatedAt);
	body.addSpacer();

	const row = body.addStack();
	row.spacing = COLUMN_GAP;

	const left = row.addStack();
	left.layoutVertically();
	addStatBar(left, month);
	left.addSpacer(10);
	addStatBar(left, badge);
	left.addSpacer(20);
	addWeek(left, data);

	const right = row.addStack();
	right.layoutVertically();
	addChart(right, data, 184);

	body.addSpacer();
}

export const landscape = {
	addStats,
	addNotice: (body, notice) => addNotice(body, notice, WIDTH),
	fillsHeight: true,
};
