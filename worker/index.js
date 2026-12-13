// Serves the prerendered site from ./build, handles the contact form at /api/contact,
// and sends www.aryaaji.com to the bare domain.
import { handleContact } from './contact.js';

export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		if (url.hostname === 'www.aryaaji.com') {
			url.hostname = 'aryaaji.com';
			return Response.redirect(url.toString(), 301);
		}
		if (url.pathname === '/api/contact') return handleContact(request, env);
		return env.ASSETS.fetch(request);
	}
};
