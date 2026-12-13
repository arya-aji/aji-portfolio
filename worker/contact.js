// POST /api/contact: checks the contact form and emails it to the inbox through
// Cloudflare Email Routing (send_email binding "EMAIL", destination set in wrangler.jsonc).
import { EmailMessage } from 'cloudflare:email';

const FROM = 'form@aryaaji.com';
const ALLOWED_HOSTS = ['aryaaji.com', 'www.aryaaji.com', 'aryaaji.aryaaku999.workers.dev'];
const LIMITS = { name: 100, email: 200, project_type: 100, budget: 100, message: 5000 };
const MIN_FILL_MS = 3000;

const json = (body, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
	});

const oneLine = (s) => s.replace(/[\r\n]+/g, ' ').trim();
const b64 = (s) => {
	const bytes = new TextEncoder().encode(s);
	let bin = '';
	for (const b of bytes) bin += String.fromCharCode(b);
	return btoa(bin);
};
const wrap = (s) => s.replace(/(.{76})/g, '$1\r\n');

export async function handleContact(request, env) {
	if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405);

	const origin = request.headers.get('origin');
	if (origin) {
		let host = '';
		try { host = new URL(origin).hostname; } catch {}
		if (!ALLOWED_HOSTS.includes(host)) return json({ ok: false, error: 'origin' }, 403);
	}

	let data;
	try {
		data = await request.json();
	} catch {
		return json({ ok: false, error: 'invalid' }, 400);
	}
	const get = (k) => (typeof data?.[k] === 'string' ? data[k].trim() : '');

	// Spam checks: hidden field must stay empty, and a person takes a few seconds to fill the form.
	if (get('botcheck') || data?.botcheck === true) return json({ ok: true });
	const started = Number(data?.started);
	if (!started || Date.now() - started < MIN_FILL_MS) return json({ ok: true });

	const f = {};
	for (const [k, max] of Object.entries(LIMITS)) {
		const v = get(k);
		if (v.length > max) return json({ ok: false, error: 'too_long', field: k }, 400);
		f[k] = v;
	}
	if (!f.name || !f.message) return json({ ok: false, error: 'missing' }, 400);
	if (!/^[^\s@<>()",;]+@[^\s@<>()",;]+\.[^\s@<>()",;]{2,}$/.test(f.email))
		return json({ ok: false, error: 'email' }, 400);
	if ((f.message.match(/https?:\/\//gi) || []).length > 3) return json({ ok: true });

	const name = oneLine(f.name);
	const body = [
		`Name: ${name}`,
		`Email: ${f.email}`,
		...(f.project_type ? [`Kind of tool: ${oneLine(f.project_type)}`] : []),
		...(f.budget ? [`Budget: ${oneLine(f.budget)}`] : []),
		'',
		f.message.replace(/\r?\n/g, '\r\n'),
		'',
		'-- ',
		'Sent from the contact form on aryaaji.com. Reply to answer them directly.'
	].join('\r\n');

	const raw = [
		`From: "aryaaji.com form" <${FROM}>`,
		`To: <${env.CONTACT_TO}>`,
		`Reply-To: <${f.email}>`,
		`Subject: =?UTF-8?B?${b64(`New inquiry from ${name}`)}?=`,
		`Message-ID: <${crypto.randomUUID()}@aryaaji.com>`,
		`Date: ${new Date().toUTCString()}`,
		'MIME-Version: 1.0',
		'Content-Type: text/plain; charset=UTF-8',
		'Content-Transfer-Encoding: base64',
		'',
		wrap(b64(body))
	].join('\r\n');

	try {
		await env.EMAIL.send(new EmailMessage(FROM, env.CONTACT_TO, raw));
	} catch (e) {
		console.error('contact send failed', e?.message || e);
		return json({ ok: false, error: 'send' }, 502);
	}
	return json({ ok: true });
}
