import { addLine, addRingWithValue } from "../components";
import { COLORS, FONTS, GAPS, RINGS, WIDE_WIDTH } from "../style";
import { addHeader } from "./header";

export function addNoticeRing(body, width, notice) {
	addRingWithValue(body, width, notice, RINGS.homeScreen);
	body.addSpacer(8);
	addLine(body, width, notice.title, COLORS.strong, FONTS.title);
	addLine(body, width, notice.detail, COLORS.muted);
}

export function addNotice(body, notice, width = WIDE_WIDTH) {
	body.addSpacer(GAPS.top + 6);
	addHeader(body, width);
	body.addSpacer();
	addNoticeRing(body, width, notice);
	body.addSpacer();
}
