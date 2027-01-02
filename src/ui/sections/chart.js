import { drawChart } from "../canvas";
import { addCell, addStatLine, addText } from "../components";
import { chartStat } from "../content";
import { COLORS, FONTS, LINE_HEIGHT, WIDE_WIDTH } from "../style";

const TODAY_WIDTH = 36;
const DATE_WIDTH = 48;

function addDates(body, [first, last], todayX) {
	const freeWidth = WIDE_WIDTH - TODAY_WIDTH;
	const leftWidth = Math.min(Math.max(todayX - TODAY_WIDTH / 2, 0), freeWidth);
	const rightWidth = freeWidth - leftWidth;
	const line = addCell(body, WIDE_WIDTH, LINE_HEIGHT);

	const start = addCell(line, leftWidth, LINE_HEIGHT);
	if (leftWidth >= DATE_WIDTH) {
		addText(start, first, COLORS.muted, FONTS.text);
		start.addSpacer();
	}

	const today = addCell(line, TODAY_WIDTH, LINE_HEIGHT);
	addText(today, "Today", COLORS.label, FONTS.text);

	const end = addCell(line, rightWidth, LINE_HEIGHT);
	if (rightWidth >= DATE_WIDTH) {
		end.addSpacer();
		addText(end, last, COLORS.muted, FONTS.text);
	}
}

export function addChart(body, data, height = 122) {
	if (!data.days) {
		return;
	}

	const stat = chartStat(data);
	addStatLine(body, stat);
	body.addSpacer(4);

	const { image, todayX } = drawChart(stat, WIDE_WIDTH, height);
	const chart = body.addImage(image);
	chart.imageSize = new Size(WIDE_WIDTH, height);
	body.addSpacer(3);

	addDates(body, stat.dates, todayX);
}
