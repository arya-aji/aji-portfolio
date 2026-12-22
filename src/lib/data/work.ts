export type WorkKind = 'SaaS product' | 'AI tool' | 'Automation' | 'Internal tools' | 'Browser extension';

export type Work = {
	slug: string;
	title: string;
	kind: WorkKind;
	year: string;
	/** Short line under the title on cards */
	tagline: string;
	/** Status pill on the card thumbnail */
	badge: string;
	summary: string;
	description: string;
	image?: { src: string; alt: string; width: number; height: number };
	stack: string[];
	links: { label: string; href: string }[];
	outcome: string[];
	problem: string;
	approach: string[];
	featured: boolean;
};

// Ordered by focus: full-stack apps, data, automation, browser extensions.
// featured: true marks the released, live products shown first on the home page.
// Sourced from the READMEs and docs of github.com/arya-aji repositories.
// Private repos get no GitHub link. Do not name the employer or its projects; never mention the statistical publications.
export const work: Work[] = [
	{
		slug: 'gerbang-dinas',
		title: 'Gerbang Dinas',
		kind: 'SaaS product',
		year: '2026',
		tagline: 'Live exam-practice platform with 400+ registered users',
		badge: 'Live',
		summary:
			'A mobile-first tryout platform that copies the real exam screen: server-controlled timer, flag-for-review, autosave, and scores per subtest against the passing grade.',
		description:
			'Gerbang Dinas (gerbangdinas.com), a mobile-first CAT tryout platform for CPNS, service-school and TKA applicants, built with Astro, SvelteKit and Supabase.',
		image: {
			src: '/img/gerbang-dinas.webp',
			alt: 'Gerbang Dinas landing page: “Coba tryout SKD gratis, di layar seperti hari-H” above a participant card to start a free CPNS or Kedinasan tryout.',
			width: 800,
			height: 506
		},
		stack: ['Astro', 'SvelteKit', 'Supabase', 'PostgreSQL', 'Midtrans', 'Cloudflare'],
		links: [{ label: 'Open gerbangdinas.com', href: 'https://gerbangdinas.com' }],
		outcome: [
			'400+ registered users in its first 7 weeks',
			'300+ people have taken a tryout',
			'3,900+ practice questions, each with a written explanation',
			'Sized for 1,000 concurrent test-takers',
			'Answer keys never reach the browser',
			'First-year infra budget under Rp1 juta'
		],
		problem:
			'Applicants practise on PDF question banks or apps that look nothing like the real CAT screen, usually on a cheap phone with patchy signal. A lost answer or a timer that resets on reload ruins the whole session.',
		approach: [
			'Three apps over one database: a static Astro landing page on Cloudflare Pages, a SvelteKit tryout app, a SvelteKit admin, and Supabase with row-level security.',
			'The timer runs on the server and every answer autosaves, so a dropped connection or a refresh never costs time or work.',
			'Grading happens server-side with a scorer per question type: right or wrong for TWK and TIU, 1 to 5 per option for TKP, complex multiple choice for TKA.',
			'Exam formats live in a registry, because question counts, durations and passing grades change with each year’s regulation.',
			'AI drafts questions and explanations, but nothing is published until a person reviews it.',
			'Midtrans checkout (QRIS, virtual account, e-wallet) plus teacher classes that only admit whitelisted emails.'
		],
		featured: true
	},
	{
		slug: 'minitube-pip',
		title: 'MiniTube PiP',
		kind: 'Browser extension',
		year: '2026',
		tagline: 'One-click Picture-in-Picture for YouTube, rated 5 stars on the Chrome Web Store',
		badge: 'Live',
		summary:
			'A Chrome extension that pops the current YouTube video into Chrome’s native Picture-in-Picture window with one click, so it keeps playing while you work.',
		description:
			'MiniTube PiP, a lightweight Chrome extension on the Chrome Web Store that opens YouTube videos in Picture-in-Picture with one click.',
		image: {
			src: '/img/minitube-pip.webp',
			alt: 'MiniTube PiP store screenshot: “One Click. Picture-in-Picture.” with a YouTube video popped out into a mini window in three steps.',
			width: 1200,
			height: 800
		},
		stack: ['JavaScript', 'Manifest V3', 'Picture-in-Picture API'],
		links: [{ label: 'Chrome Web Store', href: 'https://chromewebstore.google.com/detail/minitube-pip/nnaefjfojaokboaeojpidgacfpjihaoi' }],
		outcome: ['Rated 5 stars on the Chrome Web Store', 'One click to float a video', 'No extra player, no tracking'],
		problem:
			'Switching between a tutorial tab and an editor breaks concentration, and YouTube’s own Picture-in-Picture control is buried in a right-click menu.',
		approach: [
			'A single toolbar action that finds the playing YouTube video and hands it to Chrome’s native Picture-in-Picture window, always on top.',
			'No custom player and no data collection: it only asks for the permissions it needs.'
		],
		featured: true
	}
];

export const getWork = (slug: string) => work.find((w) => w.slug === slug);
