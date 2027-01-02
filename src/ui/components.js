import { HOUR_MS } from "../settings";
import { COLORS, COLUMN_WIDTH, FONTS, LINE_HEIGHT } from "./style";

function styleText(element, color, font) {
	element.textColor = color;
	element.font = font;
	element.lineLimit = 1;
	element.minimumScaleFactor = 0.6;
}

export function addText(stack, text, color, font) {
	const element = stack.addText(text);
	styleText(element, color, font);
}

export function addTimer(stack, timestamp, color, font) {
	const timer = stack.addDate(new Date(timestamp));
	timer.applyTimerStyle();
	styleText(timer, color, font);
	return timer;
}

export function addCell(stack, width, height) {
	const cell = stack.addStack();
	cell.size = new Size(width, height);
	cell.centerAlignContent();
	return cell;
}

export function addLine(stack, width, text, color, font = FONTS.text) {
	const cell = addCell(stack, width, LINE_HEIGHT);
	addText(cell, text, color, font);
}

export function addSymbol(stack, name, color, size) {
	const symbol = SFSymbol.named(name);
	symbol.applyFont(Font.semiboldSystemFont(size));

	const image = stack.addImage(symbol.image);
	image.imageSize = new Size(size, size);
	image.tintColor = color;
}

function addCountdown(stack, endsAt, size) {
	const showsHours = endsAt - Date.now() >= HOUR_MS;
	const font = showsHours ? size.longValueFont : size.valueFont;
	const countdown = addTimer(stack, endsAt, COLORS.strong, font);
	countdown.centerAlignText();
	// always-on display writes it in words so it needs more lines
	countdown.lineLimit = 3;
}

export function addValue(stack, { symbol, color = COLORS.accent, endsAt, value }, size) {
	const cell = addCell(stack, size.valueWidth, size.valueHeight);
	if (symbol) {
		addSymbol(cell, symbol, color, 17);
	} else if (endsAt) {
		addCountdown(cell, endsAt, size);
	} else {
		addText(cell, value, COLORS.strong, size.valueFont);
	}
}

export function addRing(stack, { percent, color = COLORS.accent }, size) {
	const ring = stack.addProgress(percent, {
		style: "circular",
		progressColor: color,
		trackColor: COLORS.track,
		thickness: size.thickness,
	});
	ring.size = new Size(size.diameter, size.diameter);
	ring.centerAlignContent();
	return ring;
}

export function addRingWithValue(stack, width, stat, size) {
	const cell = addCell(stack, width, size.diameter);
	const ring = addRing(cell, stat, size);
	addValue(ring, stat, size);
}

export function addColumn(row, stat, size) {
	const column = row.addStack();
	column.layoutVertically();
	addRingWithValue(column, COLUMN_WIDTH, stat, size);
	column.addSpacer(size.gap);
	addLine(column, COLUMN_WIDTH, stat.caption[0], COLORS.label);
	return column;
}
