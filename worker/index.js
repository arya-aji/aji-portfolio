// Serves the prerendered site from ./build and sends www.aryaaji.com to the bare domain.
export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		if (url.hostname === 'www.aryaaji.com') {
			url.hostname = 'aryaaji.com';
			return Response.redirect(url.toString(), 301);
		}
		return env.ASSETS.fetch(request);
	}
};
