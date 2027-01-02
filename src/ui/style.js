function themed(light, dark) {
	return Color.dynamic(new Color(light), new Color(dark));
}

export const COLORS = {
	backgroundTop: themed("#FBFBF9", "#2A2A2A"),
	backgroundBottom: themed("#FAFAFA", "#181818"),
	strong: themed("#020202", "#FAFAF8"),
	label: themed("#494846", "#CBCCC4"),
	muted: themed("#807F7B", "#90908E"),
	track: themed("#CACAC8", "#4D4D4D"),
	accent: new Color("#4075CD"),
	goal: new Color("#888888"),
	good: new Color("#17A16A"),
	warning: new Color("#DA6C0B"),
	tapArea: new Color("#808080", 0.01),
};

export const FONTS = {
	text: Font.mediumRoundedSystemFont(11.5),
	label: Font.mediumRoundedSystemFont(9),
	title: Font.semiboldRoundedSystemFont(13),
	value: Font.boldRoundedSystemFont(13),
	age: new Font("HelveticaNeue-Medium", 11.5),
};

const LARGEST_IPHONE_WIDTH = 440;
const { width, height } = Device.screenSize();
const screenWidth = Math.min(width, height);
const isPad = Device.isPad();
const isDuo = !isPad && screenWidth > LARGEST_IPHONE_WIDTH;

const SMALLEST_WIDGET = isPad ? 141 : 148;
const MARGIN = 8;
export const SMALL_WIDTH = SMALLEST_WIDGET - 2 * MARGIN;
export const COLUMN_WIDTH = SMALL_WIDTH / 2;

function wideWidgetWidth() {
	if (screenWidth >= 1024) {
		return 378;
	}
	if (screenWidth >= 820) {
		return 342;
	}
	if (isPad || isDuo) {
		return 305;
	}
	return Math.min(screenWidth, 420) - 54;
}

const WIDE_MARGIN = 14;
export const WIDE_WIDTH = wideWidgetWidth() - 2 * WIDE_MARGIN;

export const LINE_HEIGHT = 16;
export const GAPS = isPad ? { top: 4, bottom: 3 } : { top: 10, bottom: 7 };

const RING_SIZES = {
	small: {
		diameter: 42,
		thickness: 3.5,
		gap: 0,
		valueWidth: 33,
		valueHeight: 16,
		valueFont: Font.boldRoundedSystemFont(10),
		longValueFont: Font.boldRoundedSystemFont(7.5),
	},
	regular: {
		diameter: 48,
		thickness: 4,
		gap: 4,
		valueWidth: 37,
		valueHeight: 26,
		valueFont: Font.boldRoundedSystemFont(11.5),
		longValueFont: Font.boldRoundedSystemFont(8),
	},
	medium: {
		diameter: 55,
		thickness: 4.5,
		valueWidth: 41,
		valueHeight: 18,
		valueFont: Font.boldRoundedSystemFont(12.5),
		longValueFont: Font.boldRoundedSystemFont(9.5),
	},
	large: {
		diameter: 66,
		thickness: 5.5,
		valueWidth: 47,
		valueHeight: 21,
		valueFont: Font.boldRoundedSystemFont(14.5),
		longValueFont: Font.boldRoundedSystemFont(11),
	},
};

export const RINGS = {
	homeScreen: RING_SIZES.regular,
	rectangle: isDuo ? RING_SIZES.small : RING_SIZES.regular,
	circle: isDuo ? RING_SIZES.medium : RING_SIZES.large,
};
