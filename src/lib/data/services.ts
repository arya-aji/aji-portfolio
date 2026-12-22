export type Service = {
	id: string;
	title: string;
	pitch: string;
	examples: string[];
	timeline: string;
	price: string;
};

// Order is the focus order: everyday problems first (apps, dashboards, automation), then AI features and extensions.
// Positioning: Arya uses AI to plan and build, and checks every step. Keep claims honest: no security audits, no "harden".
export const services: Service[] = [
	{
		id: 'apps',
		title: 'Simple web apps',
		pitch:
			'Replace the shared spreadsheet that everyone is afraid to touch with a small web app: a proper form, a login, and the numbers in one place.',
		examples: [
			'Internal tools, admin panels and approval flows',
			'Small SaaS MVPs with login and Midtrans or Lemon Squeezy payments',
			'Mobile-first apps that work on cheap phones and weak signal'
		],
		timeline: '1 to 2 weeks',
		price: 'Quoted per scope'
	},
	{
		id: 'data',
		title: 'Dashboards and data cleanup',
		pitch:
			'Turn scattered Excel files and exports into one clean table, then put the numbers people ask for on a live dashboard or map.',
		examples: [
			'Clean, merge and check messy Excel and Google Sheets data',
			'Dashboards with live filters, charts and maps',
			'Geocoding addresses and simple statistical analysis'
		],
		timeline: 'Scoped per dataset',
		price: 'Quoted per scope'
	},
	{
		id: 'automation',
		title: 'Workflow automation',
		pitch:
			'A script or bot that does the copy-paste, form-filling and weekly reports for you, on a schedule or at the press of a button.',
		examples: [
			'Bots that fill web forms from a spreadsheet',
			'Moving data between apps and APIs automatically',
			'Scheduled reports to Excel, CSV or PDF'
		],
		timeline: '2 to 4 days',
		price: 'Quoted per task'
	},
	{
		id: 'ai',
		title: 'AI features with a human check',
		pitch:
			'Add AI where it saves real time, like drafting, sorting or summarising, with a person approving the result before anything goes live.',
		examples: [
			'AI drafts that wait in a review queue until someone approves them',
			'Sorting and tagging incoming messages, forms or documents',
			'Summaries of long reports or spreadsheets in plain language'
		],
		timeline: '3 days to 2 weeks',
		price: 'Quoted per scope'
	},
	{
		id: 'extensions',
		title: 'Browser extensions',
		pitch:
			'Turn a repetitive browser task into a one-click tool that runs where your team already works.',
		examples: [
			'Export data from a web app that has no export button',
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
		text: 'Describe the problem in the form. Tell me what you do by hand today or what is not working; screenshots or a screen recording help most.'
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
export const homeSteps = [
	{ title: 'You tell me the problem', text: 'Describe it in the form, or on a free 20-minute call.' },
	{ title: 'I plan it and send a fixed quote', text: 'Scope, price and delivery date in writing, within 24 hours.' },
	{ title: 'I build it with AI and check every step', text: 'You test each milestone, and pay through Upwork escrow only after you approve it.' }
];

export const faq = [
	{
		q: 'How do you use AI?',
		a: 'AI writes most of the first draft of the code. I plan the work, give the AI clear instructions, read and test what it produces, and only ship what I have checked myself. You pay for a working result, not for hours of typing.'
	},
	{
		q: 'What kind of problems are a good fit?',
		a: 'Work that repeats: copy-paste between sheets, reports built by hand every week, forms filled one by one, numbers spread across many files. Small, clear tools are where I am most useful.'
	},
	{
		q: 'You are in Jakarta. How do we work together?',
		a: 'Async first, with a written update at every milestone. Calls are scheduled after 18:00 WIB (UTC+7), which is midday in Europe and morning on the US East Coast.'
	},
	{
		q: 'What do you build with?',
		a: 'Usually SvelteKit or Next.js with Supabase and PostgreSQL, Python for automations, and Cloudflare for hosting. I pick whatever is simplest for you to keep running.'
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
