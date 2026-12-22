<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import WorkCard from '$lib/components/WorkCard.svelte';
	import ContactForm from '$lib/components/ContactForm.svelte';
	import { services, homeSteps, faq } from '$lib/data/services';
	import { servicePages } from '$lib/data/servicePages';
	import { testimonials } from '$lib/data/testimonials';
	import { work } from '$lib/data/work';
	import { site, bookingHref, ctaShort, ctaLong } from '$lib/site';
	import { onMount } from 'svelte';

	// Only the released, live products sit on the home page; everything else is on /projects.
	const featured = work.filter((w) => w.featured);
	// The first three services get full rows on the home page; the rest are linked below them.
	const mainServices = services.slice(0, 3);
	const otherServices = services.slice(3);

	// Proof strip under the hero. Only facts that can be checked. Gerbang Dinas numbers come from its database
	// (checked 2026-12-22: 412 registered users, 3,940 published questions). Rounded down so they stay true.
	const proof = [
		{ big: '400+', small: 'registered users on Gerbang Dinas, the exam-practice platform I built with AI and run' },
		{ big: '3,900+', small: 'practice questions there, each with a written explanation, drafted with AI and checked before publishing' },
		{ big: '5 stars', small: 'for MiniTube PiP on the Chrome Web Store' }
	];

	// Rotating role under the giant name, typed with a caret.
	const roles = ['AI-Assisted Developer', 'Web Apps & Dashboards', 'Automation Builder'];
	let typed = $state(roles[0]);
	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let r = 0;
		let n = roles[0].length;
		let deleting = true;
		let wait = 28;
		const id = setInterval(() => {
			if (wait > 0) return void wait--;
			if (deleting) {
				n--;
				if (n === 0) {
					deleting = false;
					r = (r + 1) % roles.length;
					wait = 4;
				}
			} else {
				n++;
				if (n === roles[r].length) {
					deleting = true;
					wait = 32;
				}
			}
			typed = roles[r].slice(0, n);
		}, 60);

		// Reveal sections as they scroll in
		const io = new IntersectionObserver(
			(entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
			{ rootMargin: '0px 0px -10% 0px' }
		);
		document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
		return () => {
			clearInterval(id);
			io.disconnect();
		};
	});

	const jsonLd = [
		{
			'@context': 'https://schema.org',
			'@type': 'Person',
			'@id': `${site.url}/#person`,
			name: site.name,
			url: site.url,
			image: `${site.url}/img/arya-cutout.webp`,
			jobTitle: 'AI-assisted developer',
			description: 'Developer in Jakarta who uses AI to help people solve their problems: simple web apps, dashboards and automations, planned, built and checked step by step.',
			email: `mailto:${site.email}`,
			address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
			alumniOf: { '@type': 'CollegeOrUniversity', name: 'Politeknik Statistika STIS' },
			knowsAbout: ['AI-assisted development', 'Workflow automation', 'Dashboards', 'Full-stack web development', 'SvelteKit', 'Next.js', 'Supabase', 'PostgreSQL', 'TypeScript', 'Python automation', 'Chrome extension development'],
			sameAs: [site.github, site.linkedin, site.upwork]
		},
		{
			'@context': 'https://schema.org',
			'@type': 'ProfessionalService',
			'@id': `${site.url}/#service`,
			name: 'Arya Aji Kusuma, AI-assisted development',
			description: 'Uses AI to turn repetitive work and messy data into simple web apps, dashboards and automations, in fixed-price milestones.',
			url: `${site.url}/services`,
			image: `${site.url}${site.ogImage}`,
			founder: { '@id': `${site.url}/#person` },
			areaServed: 'Worldwide',
			address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
			hasOfferCatalog: {
				'@type': 'OfferCatalog',
				name: 'Services',
				itemListElement: [
					...servicePages.map((s) => ({ '@type': 'Offer', itemOffered: { '@id': `${site.url}/services/${s.slug}#service` } })),
					...services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.pitch } }))
				]
			}
		},
		{
			'@context': 'https://schema.org',
			'@type': 'WebSite',
			'@id': `${site.url}/#website`,
			name: site.name,
			url: site.url,
			publisher: { '@id': `${site.url}/#person` }
		},
		{
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			mainEntity: faq.slice(0, 4).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
		}
	];
</script>

<Seo
	title="AI-Assisted Developer for Apps, Dashboards and Automations | Arya Aji Kusuma"
	description="I use AI to help you solve problems: simple web apps, dashboards and automations that replace repetitive work, planned and checked step by step. Fixed quote in 24 hours."
	{jsonLd}
/>

<!-- HERO: the offer is the largest text; the name sits smaller beside the portrait -->
<section class="hero" aria-labelledby="hero-h">
	<div class="container hero-in">
		<h1 id="hero-h" class="headline">I use <span class="outline">AI</span> to help you solve the problems that eat your week.</h1>

		<span class="portrait">
			<img
				src="/img/arya-cutout.webp"
				alt="Pixel-art portrait of Arya Aji Kusuma"
				width="724"
				height="719"
				fetchpriority="high"
				decoding="async"
			/>
			<img class="portrait-color" src="/img/arya-cutout-color.webp" alt="" aria-hidden="true" width="724" height="719" decoding="async" />
		</span>

		<div class="hero-copy">
			<p class="name-line"><span class="solid">Arya</span> <span class="outline">Aji</span> Kusuma</p>
			<p class="role" aria-label={roles[0]}><span aria-hidden="true">{typed}</span><span class="caret" aria-hidden="true"></span></p>
			<p class="tag">Messy spreadsheets, repetitive tasks, a process that takes hours? I turn them into simple web apps, dashboards and automations, and check every step myself.</p>
			<p class="hero-proof"><strong>400+</strong> registered users on a platform I built with AI</p>
			<div class="hero-actions">
				<a class="btn arrow" href={bookingHref}>{ctaLong}</a>
				<a class="text-link" href="#work">See case studies</a>
			</div>
		</div>

	</div>
</section>

<!-- PROOF -->
<section class="proof" aria-label="At a glance">
	<div class="container">
		<ul class="proof-list">
			{#each proof as p}
				<li class="reveal"><strong>{p.big}</strong><span>{p.small}</span></li>
			{/each}
		</ul>
	</div>
</section>

<!-- TESTIMONIALS (hidden until real quotes are added in $lib/data/testimonials.ts) -->
{#if testimonials.length}
<section class="section" id="testimonials" aria-labelledby="tst-h">
	<div class="container">
		<header class="section-head reveal">
			<div>
				<p class="eyebrow">Clients</p>
				<h2 id="tst-h">What people say</h2>
			</div>
		</header>
		<div class="quotes">
			{#each testimonials as t}
				<figure class="quote reveal">
					<blockquote>“{t.quote}”</blockquote>
					<figcaption><strong>{t.name}</strong>{#if t.role} · {t.role}{/if}</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>
{/if}

<!-- SERVICES -->
<section class="section" id="services" aria-labelledby="svc-h">
	<div class="container">
		<header class="section-head reveal">
			<div>
				<p class="eyebrow">Services</p>
				<h2 id="svc-h">Tell me the problem. I’ll build the simplest thing that fixes it.</h2>
			</div>
			<p>I plan the work, build it with AI and check every step myself, so you get a tool that works, not a pile of generated code.</p>
		</header>

		<ol class="rows">
			{#each mainServices as svc, i (svc.id)}
				<li class="row reveal" id={svc.id}>
					<span class="idx">{String(i + 1).padStart(2, '0')}</span>
					<div class="row-main">
						<h3>{svc.title}</h3>
						<p class="org">{svc.pitch}</p>
						<ul class="points">
							{#each svc.examples as ex}<li>{ex}</li>{/each}
						</ul>
						{#if i === 0}<a class="btn sm arrow row-link" href={bookingHref}>{ctaShort}</a>{/if}
					</div>
					<span class="when price"><strong>{svc.price}</strong><small>{svc.timeline}</small></span>
				</li>
			{/each}
		</ol>
		<p class="also reveal">Also available: {otherServices.map((o, i) => (i === 0 ? o.title : o.title.toLowerCase())).join(' and ')}. Started an app with an AI builder and got stuck? I can <a href="/services/fix-ai-built-app">finish apps built with Lovable, Bolt or v0</a> or <a href="/services/nextjs-supabase-rescue">fix a half-built web app</a>. <a href="/services">All services</a></p>
	</div>
</section>

<!-- PROJECTS -->
<section class="section" id="work" aria-labelledby="work-h">
	<div class="container">
		<header class="section-head reveal">
			<div>
				<p class="eyebrow">Case studies</p>
				<h2 id="work-h">Products I built and run</h2>
			</div>
			<p>Built solo, from database to deployment, and still running. Each case study covers the problem, the approach and the decisions behind it.</p>
		</header>

		<div class="grid">
			{#each featured as item (item.slug)}
				<WorkCard {item} />
			{/each}
		</div>

		<p class="all-link reveal"><a class="text-link" href="/projects">See all projects</a></p>
	</div>
</section>

<!-- PROCESS -->
<section class="section" id="process" aria-labelledby="proc-h">
	<div class="container">
		<header class="section-head reveal">
			<div>
				<p class="eyebrow">Process</p>
				<h2 id="proc-h">How a project runs</h2>
			</div>
		</header>
		<ol class="rows">
			{#each homeSteps as st, i}
				<li class="row reveal">
					<span class="idx">{String(i + 1).padStart(2, '0')}</span>
					<div class="row-main">
						<h3>{st.title}</h3>
						<p class="org">{st.text}</p>
					</div>
					<span></span>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- FAQ -->
<section class="section" id="faq" aria-labelledby="faq-h">
	<div class="container">
		<header class="section-head reveal">
			<div>
				<p class="eyebrow">FAQ</p>
				<h2 id="faq-h">Questions clients ask</h2>
			</div>
		</header>
		<div class="faq">
			{#each faq.slice(0, 4) as f}
				<details class="reveal">
					<summary>{f.q}</summary>
					<p>{f.a}</p>
				</details>
			{/each}
		</div>
	</div>
</section>

<!-- CONTACT -->
<section class="section contact" id="contact" aria-labelledby="contact-h">
	<div class="container">
		<p class="eyebrow">Contact</p>
		<h2 id="contact-h" class="big reveal">Tell me what eats your time.</h2>
		<p class="contact-note">{site.booking ? 'Book a free 20-minute call, or describe the problem below.' : 'Describe the problem below and I will set up a free 20-minute call.'} I reply within 24 hours from Jakarta (UTC+7) with next steps or a fixed quote.</p>
		{#if site.booking}<p class="contact-book"><a class="btn arrow" href={site.booking} rel="noopener" target="_blank">Book a free 20-minute call</a></p>{/if}
		<div class="form-wrap">
			<ContactForm compact secondary={{ label: 'Hire on Upwork', href: site.upwork }} />
		</div>
	</div>
</section>

<style>
	/* Proof strip */
	.proof {
		border-block: 1px solid var(--color-rule);
		padding-block: var(--space-xl);
	}
	.proof-list {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-lg);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.proof-list li {
		display: grid;
		gap: var(--space-2xs);
	}
	.proof-list strong {
		font-family: var(--font-display);
		font-weight: 900;
		font-size: clamp(1.75rem, 2vw + 1rem, 2.75rem);
		letter-spacing: -0.03em;
		line-height: 1;
	}
	.proof-list span {
		color: var(--color-muted);
		font-size: var(--text-sm);
		max-width: 32ch;
	}
	@media (max-width: 48rem) {
		.proof-list {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	/* Name line under the offer headline */
	.name-line {
		font-family: var(--font-display);
		font-weight: 900;
		font-size: clamp(1.5rem, 1.2vw + 1rem, 2.25rem);
		line-height: 1;
		letter-spacing: -0.035em;
		text-transform: uppercase;
		font-variation-settings: 'wdth' 118;
		color: var(--color-ink);
	}
	.name-line .outline {
		-webkit-text-stroke-width: 1.25px;
	}

	.hero-proof {
		margin-top: var(--space-md);
		font-size: var(--text-sm);
		color: var(--color-ink);
	}
	.hero-proof strong {
		font-family: var(--font-display);
		font-weight: 900;
		font-size: 1.5rem;
		letter-spacing: -0.03em;
		margin-right: 4px;
	}
	.text-link {
		color: var(--color-ink);
		font-weight: 600;
		text-underline-offset: 4px;
	}
	.also,
	.all-link {
		margin-top: var(--space-xl);
		color: var(--color-muted);
		font-size: var(--text-sm);
	}
	.also a {
		color: var(--color-ink);
		font-weight: 600;
	}

	/* Testimonials */
	.quotes {
		display: grid;
		gap: var(--space-lg);
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 22rem), 1fr));
	}
	.quote {
		margin: 0;
		padding-left: var(--space-md);
		border-left: 2px solid var(--color-ink);
	}
	.quote blockquote {
		margin: 0 0 var(--space-sm);
		font-size: var(--text-lead);
		line-height: 1.5;
	}
	.quote figcaption {
		color: var(--color-muted);
		font-size: var(--text-sm);
	}

	/* FAQ */
	.faq {
		max-width: 64rem;
		border-top: 1px solid var(--color-rule);
	}
	.faq details {
		border-bottom: 1px solid var(--color-rule);
	}
	.faq summary {
		cursor: pointer;
		padding-block: var(--space-lg);
		font-family: var(--font-display);
		font-weight: 800;
		font-size: var(--text-lg);
		letter-spacing: -0.015em;
	}
	.faq summary:focus-visible {
		outline: 2px solid var(--color-focus);
		outline-offset: 2px;
	}
	.faq details p {
		margin: 0 0 var(--space-lg);
		max-width: 64ch;
		color: var(--color-ink-2);
	}
	.contact-book {
		margin-top: var(--space-lg);
	}

	/* ---------- Hero ---------- */
	.hero {
		position: relative;
		overflow: hidden;
		margin-top: -76px; /* slide under the floating nav */
		padding-top: 96px;
	}
	.hero-in {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		grid-template-areas:
			'name name'
			'copy .';
		min-height: min(100svh, 860px);
		align-content: space-between;
		padding-bottom: 0;
	}
	.headline {
		grid-area: name;
		position: relative;
		z-index: 3;
		max-width: 15ch;
		margin: 0;
		font-size: clamp(2.75rem, 5.2vw, 5.5rem);
		line-height: 0.95;
		letter-spacing: -0.04em;
		text-wrap: balance;
		animation: rise 1s var(--ease-out) both;
	}
	.outline {
		color: transparent;
		-webkit-text-stroke: clamp(1.25px, 0.16vw, 2.25px) var(--color-ink);
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(18%);
		}
	}

	.portrait {
		position: absolute;
		z-index: 2;
		left: 72%;
		bottom: 0;
		height: 90%;
		width: auto;
		max-width: none;
		transform: translateX(-50%);
		-webkit-mask-image: linear-gradient(to bottom, #000 82%, transparent 99%);
		mask-image: linear-gradient(to bottom, #000 82%, transparent 99%);
		aspect-ratio: 724 / 719;
		animation: fade 1.2s var(--ease-out) 200ms both;
	}
	.portrait img {
		display: block;
		width: 100%;
		height: 100%;
		image-rendering: pixelated;
	}
	/* grayscale by default; the colour version fades in on hover */
	.portrait .portrait-color {
		position: absolute;
		inset: 0;
		opacity: 0;
		transition: opacity 400ms var(--ease-out);
	}
	.portrait:hover .portrait-color {
		opacity: 1;
	}
	@keyframes fade {
		from {
			opacity: 0;
			transform: translateX(-50%) translateY(24px);
		}
	}

	.hero-copy {
		grid-area: copy;
		position: relative;
		z-index: 3;
		align-self: center;
		max-width: 30ch;
		padding-block: var(--space-2xl) var(--space-3xl);
	}
	.role {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: clamp(1.3rem, 1vw + 0.9rem, 1.75rem);
		letter-spacing: -0.02em;
		line-height: 1.1;
		white-space: nowrap;
		color: var(--color-ink);
	}
	.caret {
		display: inline-block;
		width: 2px;
		height: 0.95em;
		margin-left: 3px;
		vertical-align: -0.1em;
		background: var(--color-ink);
		animation: blink 1s steps(1) infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0;
		}
	}
	.tag {
		margin-top: var(--space-md);
		color: var(--color-muted);
		font-size: 0.9375rem;
		line-height: 1.6;
	}
	.hero-actions {
		display: grid;
		justify-items: start;
		gap: var(--space-sm);
		margin-top: var(--space-xl);
	}


	@media (max-width: 52rem) {
		.hero {
			margin-top: -76px;
			padding-top: 100px;
		}
		.hero-in {
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas: 'name' 'portrait' 'copy';
			min-height: 0;
		}
		.headline {
			max-width: none;
			font-size: clamp(2.25rem, 9vw, 3.75rem);
		}
		.portrait {
			grid-area: portrait;
			position: relative;
			left: auto;
			transform: none;
			justify-self: center;
			height: auto;
			width: min(78vw, 360px);
			margin-top: -10%;
			animation-name: fade-m;
		}
		@keyframes fade-m {
			from {
				opacity: 0;
				transform: translateY(24px);
			}
		}
		.hero-copy {
			padding-block: var(--space-xl) var(--space-lg);
			max-width: none;
		}
		.role {
			white-space: normal;
			min-height: 1.1em;
		}
		.hero-actions {
			display: flex;
			flex-wrap: wrap;
		}
	}

	/* ---------- Sections ---------- */
	.section {
		padding-block: var(--section-gap-s);
	}

	/* Numbered rows: index · content · date */
	.rows {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.row {
		display: grid;
		grid-template-columns: 72px minmax(0, 1fr) auto;
		gap: var(--space-lg);
		padding-block: var(--space-xl);
		border-top: 1px solid var(--color-rule);
	}
	.row:last-child {
		border-bottom: 1px solid var(--color-rule);
	}
	.idx {
		font-size: var(--text-sm);
		color: var(--color-muted);
		font-variant-numeric: tabular-nums;
		padding-top: 0.4em;
	}
	.row-main h3 {
		font-size: clamp(1.35rem, 1vw + 1rem, 1.85rem);
		max-width: none;
	}
	.org {
		margin-top: var(--space-2xs);
		color: var(--color-muted);
		font-size: 0.9375rem;
		max-width: 60ch;
	}
	.points {
		display: grid;
		gap: var(--space-sm);
		margin: var(--space-lg) 0;
		padding: 0;
		list-style: none;
		max-width: 64ch;
	}
	.points li {
		padding-left: var(--space-md);
		border-left: 2px solid var(--color-ink);
		color: var(--color-ink-2);
		line-height: 1.6;
	}
	.row-link {
		margin-top: var(--space-lg);
	}
	.when {
		font-size: var(--text-sm);
		color: var(--color-muted);
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
		padding-top: 0.4em;
	}
	.price {
		display: grid;
		justify-items: end;
		align-content: start;
		gap: 2px;
	}
	.price strong {
		font-family: var(--font-display);
		font-size: var(--text-lg);
		font-weight: 800;
		color: var(--color-ink);
	}
	@media (max-width: 48rem) {
		.row {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-xs);
		}
		.idx,
		.when {
			padding-top: 0;
		}
		.when {
			order: -1;
			justify-self: start;
		}
		.idx {
			order: -2;
		}
		.price {
			justify-items: start;
		}
	}

	/* Project grid */
	.grid {
		display: grid;
		gap: var(--space-lg);
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 22rem), 1fr));
	}
	@media (min-width: 60rem) {
		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}


	/* Contact */
	.contact {
		padding-block: var(--section-gap) var(--section-gap-s);
	}
	.big {
		max-width: 15ch;
		font-size: clamp(2.75rem, 7vw, 6.25rem);
		line-height: 0.95;
	}
	.contact-note {
		margin-top: var(--space-xl);
		max-width: 56ch;
		color: var(--color-muted);
		font-size: var(--text-lead);
		line-height: 1.5;
	}
	.form-wrap {
		max-width: 680px;
		margin: var(--space-2xl) auto 0;
	}

	/* Scroll reveal (progressive: content is visible without JS) */
	:global(html.js) .reveal {
		opacity: 0;
		transform: translateY(16px);
		transition:
			opacity var(--dur-long) var(--ease-out),
			transform var(--dur-long) var(--ease-out);
	}
	:global(html.js) .reveal:global(.in) {
		opacity: 1;
		transform: none;
	}
	@media (prefers-reduced-motion: reduce) {
		.headline,
		.portrait {
			animation: none;
		}
		.portrait .portrait-color {
			transition: none;
		}
		:global(html.js) .reveal {
			opacity: 1;
			transform: none;
		}
	}
</style>
