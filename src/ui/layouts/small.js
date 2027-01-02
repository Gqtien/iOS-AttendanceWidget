import logo from "../../assets/logo.png" with { type: "base64" };
import { HOUR_MS } from "../../settings";
import { addCell, addColumn, addLine, addRingWithValue, addSymbol, addText, addTimer } from "../components";
import { COLORS, COLUMN_WIDTH, CONTENT_WIDTH, FONTS, GAPS, LINE_HEIGHT, RINGS } from "../style";

function addLogo(stack) {
	const image = stack.addImage(Image.fromData(Data.fromBase64String(logo)));
	image.imageSize = new Size(62, 17);
	image.tintColor = COLORS.strong;
}

function addMinutes(stack, updatedAt) {
	const minutesWidth = 24;
	const secondsWidth = 16;

	const minutes = addCell(stack, minutesWidth, LINE_HEIGHT);
	minutes.cornerRadius = 1;

	const clock = addCell(minutes, minutesWidth + 2 * secondsWidth, LINE_HEIGHT);
	addTimer(clock, updatedAt, COLORS.label, FONTS.age).rightAlignText();
}

function addAge(stack, updatedAt) {
	const hours = Math.floor((Date.now() - updatedAt) / HOUR_MS);
	if (hours > 0) {
		addText(stack, `${hours}h`, COLORS.label, FONTS.age);
		return;
	}

	addMinutes(stack, updatedAt);
	addText(stack, "m", COLORS.label, FONTS.age);
}

function addHeader(body, updatedAt) {
	const headerHeight = 26;
	const header = addCell(body, CONTENT_WIDTH, headerHeight);
	addLogo(header);
	header.addSpacer();
	if (updatedAt) {
		addAge(header, updatedAt);
		header.addSpacer(6);
	}
	addSymbol(header, "arrow.clockwise", COLORS.label, 12);
}

function addStats(body, stats, updatedAt) {
	addHeader(body, updatedAt);
	body.addSpacer(GAPS.top);

	const row = body.addStack();
	for (const stat of stats) {
		const column = addColumn(row, stat, RINGS.homeScreen);
		addLine(column, COLUMN_WIDTH, stat.caption[1], COLORS.label);
		addLine(column, COLUMN_WIDTH, stat.detail, COLORS.muted);
	}
	body.addSpacer(GAPS.bottom);
}

function addNotice(body, notice) {
	addHeader(body);
	body.addSpacer(GAPS.top + 5);
	addRingWithValue(body, CONTENT_WIDTH, notice, RINGS.homeScreen);
	body.addSpacer(8);
	addLine(body, CONTENT_WIDTH, notice.title, COLORS.strong, FONTS.title);
	addLine(body, CONTENT_WIDTH, notice.detail, COLORS.muted);
	body.addSpacer(GAPS.bottom + 7);
}

export const small = { addStats, addNotice };
