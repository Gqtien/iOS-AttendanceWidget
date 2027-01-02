function cookieHeader(cookies) {
	return cookies.map(({ name, value }) => `${name}=${value}`).join("; ");
}

export async function send(url, cookies) {
	const request = new Request(url);
	request.timeoutInterval = 10;
	if (cookies) {
		request.headers = { Cookie: cookies };
	}

	let redirect = null;
	request.onRedirect = (target) => {
		redirect = target.url;
		return null;
	};

	const data = await request.load();
	const { response } = request;
	if (response.statusCode >= 400) {
		throw new Error(`${url} => ${response.statusCode}`);
	}

	return {
		redirect,
		cookies: cookieHeader(response.cookies ?? []),
		body: data?.toRawString() ?? "",
	};
}
