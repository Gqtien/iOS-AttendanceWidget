import { addSymbol, addText, addTimer } from "../components";
import { pickStat } from "../content";
import { COLORS, FONTS } from "../style";

const SYMBOL_SIZE = 15;

function addStats(body, [month, badge]) {
	const stat = pickStat(month, badge);
	if (stat.endsAt) {
		addSymbol(body, "timer", COLORS.strong, SYMBOL_SIZE);
		addTimer(body, stat.endsAt, COLORS.strong, FONTS.text);
		return;
	}

	const text = stat.value?.endsWith("%") ? `${stat.value} · ${stat.detail}` : stat.detail;
	addSymbol(body, stat.symbol ?? "calendar", COLORS.strong, SYMBOL_SIZE);
	addText(body, text, COLORS.strong, FONTS.text);
}

function addNotice(body, { symbol, title }) {
	addSymbol(body, symbol, COLORS.strong, SYMBOL_SIZE);
	addText(body, title, COLORS.strong, FONTS.text);
}

export const inline = { addStats, addNotice };
