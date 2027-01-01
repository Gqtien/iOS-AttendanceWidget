import logo from "../assets/logo.svg" with { type: "text" };
import refresh from "../assets/refresh.svg" with { type: "text" };
import { COLORS } from "./style";

function toPoint(text) {
	const [x, y] = text.split(",").map(Number);
	return new Point(x, y);
}

function drawIcon(svg, size) {
	const canvas = new DrawContext();
	canvas.size = size;
	canvas.opaque = false;
	canvas.respectScreenScale = true;
	canvas.setFillColor(Color.black());

	for (const [, points] of svg.matchAll(/points="(.*?)"/g)) {
		const path = new Path();
		path.addLines(points.split(" ").map(toPoint));
		canvas.addPath(path);
		canvas.fillPath();
	}

	return canvas.getImage();
}

function addIcon(stack, svg, size, color) {
	const icon = stack.addImage(drawIcon(svg, size));
	icon.imageSize = size;
	icon.tintColor = color;
}

export function addLogo(stack) {
	addIcon(stack, logo, new Size(62, 17), COLORS.strong);
}

export function addRefresh(stack) {
	addIcon(stack, refresh, new Size(12.3, 11.7), COLORS.label);
}
