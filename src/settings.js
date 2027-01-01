export const SITE = "https://attendance.42lyon.fr";
export const DASHBOARD_URL = `${SITE}/me`;
export const SCRIPT_URL = "https://github.com/Gqtien/iOS-AttendanceWidget/releases/latest/download/AttendanceWidget.js";
export const SESSION_COOKIE = "attendance-session";
export const SESSION_KEY = "42attendance.session";
export const CACHE_FILE = "42attendance.json";

const MINUTE_MS = 60 * 1000;
export const HOUR_MS = 60 * MINUTE_MS;
export const CACHE_TTL_MS = 12 * HOUR_MS;
export const REFRESH_MS = 15 * MINUTE_MS;
export const UPDATE_MS = 24 * HOUR_MS;
