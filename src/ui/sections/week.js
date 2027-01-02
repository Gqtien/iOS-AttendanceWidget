import { addBar, addCell, addStatLine, addText } from "../components";
import { weekStat } from "../content";
import { COLORS, FONTS, LINE_HEIGHT, WIDE_WIDTH } from "../style";

const NAME_WIDTH = 36;
const HOURS_WIDTH = 42;

function addDay(body, day) {
	const color = day.isToday ? COLORS.label : COLORS.muted;
	const row = addCell(body, WIDE_WIDTH, LINE_HEIGHT);

	const name = addCell(row, NAME_WIDTH, LINE_HEIGHT);
	addText(name, day.name, color, FONTS.text);
	name.addSpacer();

	addBar(row, day, WIDE_WIDTH - NAME_WIDTH - HOURS_WIDTH, 5);

	const hours = addCell(row, HOURS_WIDTH, LINE_HEIGHT);
	hours.addSpacer();
	addText(hours, day.value, color, FONTS.text);
}

export function addWeek(body, data) {
	if (!data.days) {
		return;
	}

	const stat = weekStat(data);
	addStatLine(body, stat);
	body.addSpacer(5);
	for (const day of stat.days) {
		addDay(body, day);
	}
}
