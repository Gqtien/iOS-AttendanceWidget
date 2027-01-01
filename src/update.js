import { saveScript } from "./attendance/storage";
import { SCRIPT_URL } from "./settings";

export async function update() {
	try {
		const request = new Request(SCRIPT_URL);
		request.timeoutInterval = 10;

		const script = await request.loadString();
		const { statusCode } = request.response;
		if (statusCode !== 200) {
			throw new Error(`${SCRIPT_URL} => ${statusCode}`);
		}

		saveScript(script);
	} catch (error) {
		console.error(error);
	}
}
