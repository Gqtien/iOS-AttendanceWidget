import { addStatBar } from "../components";
import { addChart } from "../sections/chart";
import { addHeader } from "../sections/header";
import { addNotice } from "../sections/notice";
import { WIDE_WIDTH } from "../style";

function addStats(body, [month, badge], data) {
	body.addSpacer();
	addHeader(body, WIDE_WIDTH, data.updatedAt);
	body.addSpacer();
	addStatBar(body, month);
	body.addSpacer(10);
	addStatBar(body, badge);
	body.addSpacer();
	addChart(body, data);
	body.addSpacer();
}

export const large = { addStats, addNotice, fillsHeight: true };
