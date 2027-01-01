import { signIn } from "./attendance/login";
import { load } from "./attendance/session";
import { scriptAge } from "./attendance/storage";
import { UPDATE_MS } from "./settings";
import { buildWidget } from "./ui/widget";
import { update } from "./update";

async function main() {
	let data = await load();
	if (config.runsInApp && data.needsLogin) {
		await signIn();
		data = await load();
	}
	if (data.needsUpdate || scriptAge() > UPDATE_MS) {
		await update();
	}

	const widget = buildWidget(data);
	if (config.runsInWidget) {
		Script.setWidget(widget);
	} else {
		await widget.presentSmall();
	}
}

if (!args.widgetAction) {
	await main();
}
Script.complete();
