import { addLine, addRingWithValue } from "../components";
import { COLORS, FONTS, RINGS } from "../style";

export function addNoticeRing(body, width, notice) {
	addRingWithValue(body, width, notice, RINGS.homeScreen);
	body.addSpacer(8);
	addLine(body, width, notice.title, COLORS.strong, FONTS.title);
	addLine(body, width, notice.detail, COLORS.muted);
}
