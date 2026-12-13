export type Service = {
	id: string;
	title: string;
	pitch: string;
	examples: string[];
	timeline: string;
	price: string;
};

// Order is the focus order: the Next.js + Supabase rescue first, then full-stack, data, automation, browser extensions.
// The rescue price comes from site.auditPrice so it can stay empty until it is decided.
export const services: Service[] = [
	{
		id: 'rescue',
		title: 'Next.js and Supabase rescue',
		pitch:
			'Inherited an app the last developer left half-done, or an MVP that starts breaking once real users arrive? I audit it first, then fix what matters in small tested milestones.',
		examples: [
			'Audit in 3 days: row-level security, auth, keys and secrets, slow queries, error handling',
			'A written report with a prioritised fix list and estimates, yours to keep',
			'Fixes as fixed-price milestones, with tests around what was broken and notes your team can maintain'
		],
		timeline: 'Audit in 3 days',
		price: 'Fixed price'
	},
	{
		id: 'fullstack',
		title: 'Full-stack web apps',
		pitch:
			'Replace the shared spreadsheet that everyone is afraid to touch with a small web app that has real validation, a real login and payments if you need them.',
		examples: [
			'Internal tools, admin panels and approval flows',
			'SaaS MVPs with auth and Midtrans or Lemon Squeezy billing',
			'Mobile-first apps that work on cheap phones and weak signal'
		],
		timeline: '1 to 2 weeks',
		price: 'Quoted per scope'
	},
	{
		id: 'data',
		title: 'Data pipelines and dashboards',
		pitch:
			'Turn scattered Excel files and exports into one clean database, then put the numbers people ask for on a live dashboard or map.',
		examples: [
			'Clean, merge and validate messy Excel and Google Sheets data',
			'Dashboards with live filters, charts and maps',
			'Geocoding addresses and statistical analysis'
		],
		timeline: 'Scoped per dataset',
		price: 'Quoted per scope'
	},
	{
		id: 'automation',
		title: 'Workflow automation',
		pitch:
			'A Python job or bot that does the copy-paste, form-filling and reporting for you, on a schedule or on demand.',
		examples: [
			'Bots that fill web forms from a spreadsheet',
			'Syncing data between REST APIs',
			'Scheduled reports to Excel, CSV or PDF'
		],
		timeline: '2 to 4 days',
		price: 'Quoted per task'
	},
	{
		id: 'extensions',
		title: 'Browser extensions',
		pitch:
			'Turn a repetitive browser task into a one-click tool that runs where your team already works.',
		examples: [
			'Scrape or export data from a web app that has no export button',
			'Autofill forms from a sheet or CRM',
			'Add missing buttons, filters or shortcuts to tools you use daily'
		],
		timeline: '3 to 5 days',
		price: '$149 to $349'
	}
];

export const steps = [
	{
		title: 'Request a free 20-minute call',
		text: 'Describe the problem in the form. Tell me what is broken or what you do by hand today; screenshots or a screen recording help most.'
	},
	{
		title: 'Get a fixed quote',
		text: 'Within 24 hours you get a scope, a price and a delivery date. No hourly surprises.'
	},
	{
		title: 'Pay per milestone',
		text: 'Work runs through Upwork escrow. Funds are released only after you test and approve each milestone.'
	},
	{
		title: 'Receive the handover',
		text: 'Source code, a short guide and, for extensions, a Chrome Web Store-ready package.'
	}
];

// Short version of the process for the home page.
export const rescueSteps = [
	{ title: 'Request a free 20-minute call', text: 'Describe what is broken in the form.' },
	{ title: 'Get a fixed quote in 24 hours', text: 'Scope, price and delivery date, in writing.' },
	{ title: 'Pay per milestone', text: 'Through Upwork escrow, released only after you approve the work.' }
];

export const faq = [
	{
		q: 'What stack do you work in?',
		a: 'Mainly Next.js, SvelteKit and TypeScript on Supabase and PostgreSQL. I also work in Astro, Hono and Python (FastAPI), and ship to Cloudflare, Vercel or a VPS.'
	},
	{
		q: 'Can you take over code someone else wrote?',
		a: 'Yes, that is the main thing I do. The audit is how I learn the codebase before promising anything, so you know the real state of the app before you commit to a bigger budget.'
	},
	{
		q: 'You are in Jakarta. How do we work together?',
		a: 'Async first, with a written update at every milestone. Calls are scheduled after 18:00 WIB (UTC+7), which is midday in Europe and morning on the US East Coast.'
	},
	{
		q: 'Do you offer urgent or on-call support?',
		a: 'No. I work in planned milestones and take a small number of projects at a time, so each one gets proper attention.'
	},
	{
		q: 'How do payments work?',
		a: 'Through Upwork escrow, per milestone. Money is released only after you have tested and approved the work.'
	}
];
