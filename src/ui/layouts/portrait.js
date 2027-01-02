import { addStatBar } from "../components";
import { addChart } from "../sections/chart";
import { addHeader } from "../sections/header";
import { addNotice } from "../sections/notice";
import { addWeek } from "../sections/week";
import { WIDE_WIDTH } from "../style";

function addStats(body, [month, badge], data) {
	body.addSpacer();
	addHeader(body, WIDE_WIDTH, data.updatedAt);
	body.addSpacer();
	addStatBar(body, month);
	body.addSpacer(10);
	addStatBar(body, badge);
	body.addSpacer();
	addWeek(body, data);
	body.addSpacer();
	addChart(body, data);
	body.addSpacer();
}

export const portrait = { addStats, addNotice, fillsHeight: true };
