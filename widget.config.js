import { version } from "./package.json";
import scenarios from "./test/scenarios.js";

export default {
	name: "AttendanceWidget",
	version,
	entry: "./src/main.js",
	color: "gray",
	glyph: "user-clock",
	families: [
		"small",
		"medium",
		"large",
		"extraLarge",
		"extraLargePortrait",
		"accessoryRectangular",
		"accessoryCircular",
		"accessoryInline",
	],
	scenarios,
};
