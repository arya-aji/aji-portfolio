// Static assets are always sent whole, but Safari (iPhone, iPad, Mac) only plays a video when the
// server can send part of a file. This answers "Range: bytes=…" requests for the files in /video.

/** @returns {[number, number] | null | undefined} first and last byte; null = not satisfiable; undefined = send the whole file */
export function parseRange(header, size) {
	const m = /^bytes=(\d*)-(\d*)$/.exec((header || '').trim());
	if (!m || (!m[1] && !m[2])) return undefined;
	const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
	const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
	if (m[1] && m[2] && Number(m[2]) < start) return undefined;
	return start >= size || (!m[1] && Number(m[2]) === 0) ? null : [start, end];
}

export async function withRange(request, res) {
	if (res.status !== 200 && res.status !== 304) return res;
	const headers = new Headers(res.headers);
	// Kept for a day, so the player does not ask again about parts it already has on every seek
	headers.set('Cache-Control', 'public, max-age=86400');
	if (res.status === 304) return new Response(null, { status: 304, headers });
	headers.set('Accept-Ranges', 'bytes');
	const ifRange = request.headers.get('if-range');
	const wanted = request.method === 'GET' && request.headers.has('range') && (!ifRange || ifRange === res.headers.get('etag'));
	if (!wanted) return new Response(res.body, { status: 200, headers });

	const file = await res.arrayBuffer();
	const range = parseRange(request.headers.get('range'), file.byteLength);
	if (range === undefined) return new Response(file, { status: 200, headers });
	if (range === null) {
		headers.set('Content-Range', `bytes */${file.byteLength}`);
		headers.delete('Content-Length');
		return new Response(null, { status: 416, headers });
	}
	const [start, end] = range;
	headers.set('Content-Range', `bytes ${start}-${end}/${file.byteLength}`);
	headers.set('Content-Length', String(end - start + 1));
	return new Response(file.slice(start, end + 1), { status: 206, headers });
}
