import logo from "../../assets/logo.png" with { type: "base64" };
import { HOUR_MS } from "../../settings";
import { addCell, addSymbol, addText, addTimer } from "../components";
import { COLORS, FONTS, LINE_HEIGHT } from "../style";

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

export function addHeader(body, width, updatedAt) {
	const header = addCell(body, width, 26);
	addLogo(header);
	header.addSpacer();
	if (updatedAt) {
		addAge(header, updatedAt);
		header.addSpacer(6);
	}
	addSymbol(header, "arrow.clockwise", COLORS.label, 12);
}
