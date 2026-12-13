export type Note = {
	slug: string;
	title: string;
	description: string;
	date: string;
	updated?: string;
};

export const notes: Note[] = [
	{
		slug: 'supabase-rls-checklist',
		title: 'A Supabase row-level security checklist before you launch',
		description:
			'Ten checks I run on every Supabase app before it goes live: RLS on every exposed table, policies that are not too broad, keys, views, functions and storage.',
		date: '2026-12-13'
	},
	{
		slug: 'steering-ai-to-write-small-code',
		title: 'Steering an AI assistant to write small code',
		description:
			'AI coding tools reach for React templates and npm packages by default. Here is how I set strict rules so the output stays tiny and fast.',
		date: '2026-09-17'
	}
];
