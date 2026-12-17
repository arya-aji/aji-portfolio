// Serves the prerendered site from ./build, handles the contact form at /api/contact,
// sends http and www.aryaaji.com to https://aryaaji.com, and keeps preview and
// workers.dev copies of the site out of search results.
import { handleContact } from './contact.js';

const CANONICAL_HOST = 'aryaaji.com';

export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		// Cloudflare's edge sets CF-Visitor to the scheme the visitor used; it is absent in local dev.
		const viaHttp = (request.headers.get('cf-visitor') || '').includes('"http"');
		if (url.hostname === 'www.aryaaji.com' || (url.hostname === CANONICAL_HOST && viaHttp)) {
			url.hostname = CANONICAL_HOST;
			url.protocol = 'https:';
			return Response.redirect(url.toString(), 301);
		}
		// The exam-practice SaaS case study moved here when its product name came off the site.
		if (url.pathname.replace(/\/$/, '') === '/projects/gerbang-dinas') {
			return Response.redirect(`${url.origin}/projects/exam-practice-saas`, 301);
		}
		if (url.pathname === '/api/contact') return handleContact(request, env);
		const res = await env.ASSETS.fetch(request);
		if (url.hostname !== CANONICAL_HOST) {
			const copy = new Response(res.body, res);
			copy.headers.set('X-Robots-Tag', 'noindex');
			return copy;
		}
		return res;
	}
};
