// One page per service people search for. Each page answers the search in its first paragraph,
// so search engines and AI assistants can quote it, then lists what is checked, what you get and FAQ.
// Keep every claim checkable: no client names without permission, no invented numbers.

export type ServicePage = {
	slug: string;
	/** <title>, without the name suffix */
	seoTitle: string;
	h1: string;
	/** Meta description, about 150 characters */
	description: string;
	/** Short name used in lists and schema */
	name: string;
	/** First paragraph: the direct answer to the search */
	answer: string;
	forWho: string[];
	checks: { title: string; items: string[] };
	deliverables: string[];
	timeline: string;
	price: string;
	faq: { q: string; a: string }[];
};

// Slugs are kept from the earlier Next.js/Supabase positioning so existing links and search results still work.
// Copy is honest about scope: small apps, AI-assisted, every step checked. No formal security audits.
export const servicePages: ServicePage[] = [
	{
		slug: 'fix-ai-built-app',
		seoTitle: 'Finish an app you started with Lovable, Bolt, v0 or Cursor',
		h1: 'Finish an app you started with Lovable, Bolt, v0 or Cursor',
		name: 'Finishing AI-built apps',
		description:
			'Started an app with an AI builder and got stuck? I build with the same kind of tools, with a plan and a check at every step, to get it working for real users.',
		answer:
			'AI app builders get you to a demo fast, then every new prompt starts breaking something that used to work. I build with AI every day too, but with a plan: I read what the tool generated, write down what is missing, then fix and finish the app in small steps, checking each one before it reaches you. Basic safety comes first, like turning on row-level security and keeping keys out of the browser.',
		forWho: [
			'Founders who built an MVP with Lovable, Bolt, v0, Replit or Cursor and now have real users',
			'Apps where every new prompt to the AI breaks something that worked before',
			'Teams that want to keep the app but move it into a normal repository and deployment'
		],
		checks: {
			title: 'The problems I see most',
			items: [
				'Supabase tables readable or writable by anyone with the public key',
				'Login that works in the browser but not on the server, or the other way round',
				'Forms, payments and emails that fail without telling anyone',
				'The same logic copied into many components, so one fix needs ten edits',
				'No tests, so each change is a guess'
			]
		},
		deliverables: [
			'A plain-language note on what works, what is missing and what each fix would take',
			'Fixes and missing features as fixed-price milestones, each tested before you approve it',
			'The project in your own GitHub repository with a working deploy, so you are not tied to one tool'
		],
		timeline: 'First look in 2 to 3 days, then milestones',
		price: 'Fixed price per milestone, quoted within 24 hours',
		faq: [
			{
				q: 'Can I keep using Lovable or Bolt after you fix it?',
				a: 'Yes, if you want to. I tell you which parts are safe to keep editing with the tool and which parts should only change through reviewed code.'
			},
			{
				q: 'Is it cheaper to start over?',
				a: 'Usually not. Most AI-built apps have a usable core and a few gaps. My first look tells you which case you are in before you spend more.'
			},
			{
				q: 'Do you use AI tools yourself?',
				a: 'Yes, every day. I plan the work, give the AI clear instructions and check what it writes. I wrote about how I keep AI-generated code small in my notes.'
			}
		]
	},
	{
		slug: 'nextjs-supabase-rescue',
		seoTitle: 'Finish or fix a half-built Next.js or Supabase app',
		h1: 'Finish or fix a half-built web app',
		name: 'Fixing a half-built web app',
		description:
			'Your developer left, or the MVP stopped working? I go through the app with AI, tell you in plain words where it stands, and fix what blocks you in small, tested steps.',
		answer:
			'If you have a small Next.js or Supabase app that someone left half-done, I start by reading through it with AI tools and writing down, in plain words, what works, what is broken and what each fix would take. Then I fix the most important problems in small, fixed-price steps, and you test each one before you pay. Small, clear jobs suit me best; for a large codebase or a formal security review, a specialist is a better fit, and I will tell you so.',
		forWho: [
			'Founders whose developer left in the middle of the project',
			'Small teams whose internal tool or MVP stopped working',
			'Anyone with a demo that needs a few more features before people can use it'
		],
		checks: {
			title: 'What I look at first',
			items: [
				'What already works, and what each screen and table is for',
				'The errors and broken flows users run into first',
				'Basic setup: logins, row-level security turned on, keys kept out of the browser',
				'How the app is deployed, and how to run it again from scratch'
			]
		},
		deliverables: [
			'A plain-language note on the state of the app, with a short fix list and prices',
			'Fixes as fixed-price milestones, each tested before you approve it',
			'A short handover note so your team, or the next developer, can carry on'
		],
		timeline: 'First look in 2 to 3 days, then fixes in milestones',
		price: 'Fixed price per milestone, quoted within 24 hours',
		faq: [
			{
				q: 'Can you work on code I did not write with you?',
				a: 'Yes, if it is a small app. I read it first and tell you honestly whether I am the right person before you pay for any fixes.'
			},
			{
				q: 'Do you need access to production?',
				a: 'Not at first. A copy of the repository and read access to a staging or development project is enough to start. Production access is only needed when a fix has to be deployed, and only with your approval.'
			},
			{
				q: 'Do you rewrite everything?',
				a: 'No. A rewrite is rarely the cheapest fix. I keep what works and replace only the parts that block you.'
			},
			{
				q: 'How do we pay?',
				a: 'Per milestone through Upwork escrow. Money is released only after you test and approve the work.'
			}
		]
	},
	{
		slug: 'supabase-security-audit',
		seoTitle: 'Supabase setup check: row-level security, keys and storage basics',
		h1: 'Supabase setup check for small apps',
		name: 'Supabase setup check',
		description:
			'A quick check of the Supabase basics small apps often miss: row-level security on every table, keys out of the browser, storage set right. You get a plain fix list.',
		answer:
			'This is a check of the Supabase settings that small apps, especially AI-built ones, often get wrong. I go through Supabase’s own security advisor, every table’s row-level security, your storage buckets and where your keys live, then give you a plain list of what to change, with the SQL to do it. It covers the common mistakes; it is not a formal security audit or penetration test.',
		forWho: [
			'Apps built quickly with Supabase, including apps generated by Lovable, Bolt or v0',
			'Teams about to launch who want the common mistakes caught first',
			'Anyone who has never tried their app as a logged-out or ordinary logged-in user'
		],
		checks: {
			title: 'What the check covers',
			items: [
				'Tables in exposed schemas with row-level security turned off',
				'Policies that let everyone in, such as using (true)',
				'Insert and update policies without a with check clause',
				'Storage buckets and whether they are public or private',
				'The service role key or other secrets in client code, the repository or the browser',
				'Basic auth settings: email confirmation and redirect URLs'
			]
		},
		deliverables: [
			'A plain list of issues, most urgent first, each with how to see it yourself',
			'SQL for the policy fixes, tried on a copy of your schema',
			'An optional follow-up milestone where I apply the fixes'
		],
		timeline: 'Usually 2 to 3 days for a small app',
		price: 'Fixed price, quoted after a look at your schema',
		faq: [
			{
				q: 'Is this a full security audit?',
				a: 'No. It catches the common setup mistakes. If your app handles payments at scale, health data or anything regulated, get a dedicated security review.'
			},
			{
				q: 'Is the Supabase anon key safe to put in the browser?',
				a: 'Yes, it is designed to be public. It is only safe when row-level security is on for every exposed table and the policies are correct. The service role key is different: it bypasses row-level security and must never reach the browser.'
			},
			{
				q: 'Do you need my production data?',
				a: 'No. I work from your schema, policies and code, and test against a copy or a staging project with fake data.'
			},
			{
				q: 'Do you run Supabase yourself?',
				a: 'Yes. Gerbang Dinas, the exam-practice platform I built and run, has 400+ registered users on Supabase with row-level security across three apps that share one database.'
			}
		]
	}
];
