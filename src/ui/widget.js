import { DASHBOARD_URL, REFRESH_MS } from "../settings";
import { badgeStat, monthStat, notice } from "./content";
import { circle } from "./layouts/circle";
import { inline } from "./layouts/inline";
import { landscape } from "./layouts/landscape";
import { large } from "./layouts/large";
import { medium } from "./layouts/medium";
import { portrait } from "./layouts/portrait";
import { rectangle } from "./layouts/rectangle";
import { small } from "./layouts/small";
import { COLORS } from "./style";

const LAYOUTS = {
	accessoryCircular: circle,
	accessoryInline: inline,
	accessoryRectangular: rectangle,
	small,
	medium,
	large,
	extraLarge: landscape,
	extraLargePortrait: portrait,
};

function background() {
	const gradient = new LinearGradient();
	gradient.colors = [COLORS.backgroundTop, COLORS.backgroundBottom];
	gradient.locations = [0, 1];
	gradient.startPoint = new Point(0, 0);
	gradient.endPoint = new Point(0, 1);
	return gradient;
}

function addCentered(stack) {
	const spacerMinimum = 8;
	stack.spacing = -spacerMinimum;
	stack.addSpacer();
	const child = stack.addStack();
	stack.addSpacer();
	return child;
}

function addBody(widget, layout, needsLogin) {
	if (layout === inline) {
		return widget;
	}

	const button = widget.addStack();
	if (!needsLogin) {
		button.setAction("Refresh", { id: "refresh" });
	}

	const area = button.addStack();
	area.layoutVertically();
	area.backgroundColor = COLORS.tapArea;

	const row = layout.fillsHeight ? area.addStack() : addCentered(area);
	const body = addCentered(row);
	body.layoutVertically();
	return body;
}

export function buildWidget(data) {
	const now = Date.now();
	let badge = null;
	if (data.badge?.expiresAt > now) {
		badge = data.badge;
	}

	const widget = new ListWidget();
	widget.backgroundGradient = background();
	widget.setPadding(0, 0, 0, 0);
	widget.url = data.needsLogin ? URLScheme.forRunningScript() : DASHBOARD_URL;
	widget.refreshAfterDate = new Date(Math.min(now + REFRESH_MS, badge?.expiresAt ?? Infinity));

	const layout = LAYOUTS[config.widgetFamily] ?? small;
	const body = addBody(widget, layout, data.needsLogin);
	if (data.updatedAt) {
		const stats = [monthStat(data.month), badgeStat(badge)];
		layout.addStats(body, stats, data);
	} else {
		layout.addNotice(body, notice(data));
	}

	return widget;
}
