import { addStatBar } from "../components";
import { addHeader } from "../sections/header";
import { addNotice } from "../sections/notice";
import { WIDE_WIDTH } from "../style";

function addStats(body, [month, badge], data) {
	body.addSpacer();
	addHeader(body, WIDE_WIDTH, data.updatedAt);
	body.addSpacer();
	addStatBar(body, month);
	body.addSpacer();
	addStatBar(body, badge);
	body.addSpacer();
}

export const medium = { addStats, addNotice, fillsHeight: true };
