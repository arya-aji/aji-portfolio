import { error } from '@sveltejs/kit';
import { servicePages } from '$lib/data/servicePages';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => servicePages.map((s) => ({ slug: s.slug }));

export const load: PageLoad = ({ params }) => {
	const page = servicePages.find((s) => s.slug === params.slug);
	if (!page) error(404, 'Service not found');
	return { page, others: servicePages.filter((s) => s.slug !== page.slug) };
};
