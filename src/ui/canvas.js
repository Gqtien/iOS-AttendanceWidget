import { COLORS } from "./style";

const LINE = 3;
const HALO = 18;

function drawLine(canvas, points, color, thickness) {
	const path = new Path();
	path.move(points[0]);
	for (let i = 1; i < points.length - 1; i++) {
		const corner = points[i];
		const next = points[i + 1];
		const middle = new Point((corner.x + next.x) / 2, (corner.y + next.y) / 2);
		path.addQuadCurve(middle, corner);
	}
	path.addLine(points.at(-1));

	canvas.addPath(path);
	canvas.setStrokeColor(color);
	canvas.setLineWidth(thickness);
	canvas.strokePath();
}

function findX(points, y) {
	const index = points.findIndex((point) => point.y <= y);
	const from = points[index - 1];
	const to = points[index];
	const progress = (from.y - y) / (from.y - to.y);
	return from.x + progress * (to.x - from.x);
}

function drawFade(canvas, points, color, opacity) {
	const bottom = points[0].y;
	const top = points.at(-1).y;
	const right = points.at(-1).x;

	for (let row = bottom - 1; row >= top; row--) {
		const middle = row + 0.5;
		const left = findX(points, middle);
		const strength = (bottom - row) / (bottom - top);
		canvas.setFillColor(new Color(color.hex, opacity * strength));
		canvas.fillRect(new Rect(left, row, right - left, 1));
	}
}

function drawDot(canvas, center, color, diameter) {
	const x = center.x - diameter / 2;
	const y = center.y - diameter / 2;
	canvas.setFillColor(color);
	canvas.fillEllipse(new Rect(x, y, diameter, diameter));
}

function placePoints({ goal, done, elapsedDays }, width, height) {
	const days = goal.length - 1;
	const highest = Math.max(goal.at(-1), done.at(-1), 1);
	const margin = HALO / 2;
	const left = LINE / 2;
	const bottom = height - margin;

	const toPoint = (minutes, day) => {
		const x = left + (day / days) * (width - left);
		const y = bottom - (minutes / highest) * (height - HALO);
		return new Point(x, y);
	};

	const today = toPoint(done.at(-1), elapsedDays);
	today.x = Math.min(Math.max(today.x, margin), width - margin);

	const goalLine = goal.map(toPoint);
	const doneLine = done.slice(0, -1).map(toPoint);
	doneLine.push(today);

	return { goalLine, doneLine, today };
}

export function drawChart(stat, width, height) {
	const { goalLine, doneLine, today } = placePoints(stat, width, height);

	const canvas = new DrawContext();
	canvas.size = new Size(width, height);
	canvas.opaque = false;
	canvas.respectScreenScale = true;

	drawFade(canvas, goalLine, COLORS.goal, 0.39);
	drawLine(canvas, goalLine, new Color(COLORS.goal.hex, 0.55), 2);

	drawFade(canvas, doneLine, COLORS.accent, 0.53);
	drawLine(canvas, doneLine, COLORS.accent, LINE);
	drawDot(canvas, doneLine[0], COLORS.accent, LINE);

	drawDot(canvas, today, new Color(COLORS.accent.hex, 0.3), HALO);
	drawDot(canvas, today, COLORS.accent, 9);

	return { image: canvas.getImage(), todayX: today.x };
}
