<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { site, bookingHref, ctaLong } from '$lib/site';
	import { testimonials } from '$lib/data/testimonials';

	let { data } = $props();
	const p = $derived(data.page);
	const url = $derived(`${site.url}/services/${p.slug}`);
	const quote = testimonials[0];

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'Service',
			'@id': `${url}#service`,
			name: p.name,
			serviceType: p.name,
			description: p.answer,
			url,
			provider: { '@id': `${site.url}/#person` },
			areaServed: 'Worldwide',
			offers: { '@type': 'Offer', description: p.price, availability: 'https://schema.org/InStock' }
		},
		{
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Services', item: `${site.url}/services` },
				{ '@type': 'ListItem', position: 2, name: p.name, item: url }
			]
		}
	]);
</script>

<Seo title={p.seoTitle} description={p.description} {jsonLd} />

<article class="wrap page">
	<nav class="crumbs" aria-label="Breadcrumb"><a href="/services">Services</a> / <span aria-current="page">{p.name}</span></nav>

	<header class="head">
		<h1>{p.h1}</h1>
		<p class="lede">{p.answer}</p>
		<p class="facts"><span><strong>Timeline</strong> {p.timeline}</span><span><strong>Price</strong> {p.price}</span></p>
		<p class="links">
			<a class="btn arrow" href={bookingHref}>{ctaLong}</a>
			<a class="btn ghost" href={site.upwork} rel="noopener" target="_blank">Hire on Upwork</a>
		</p>
	</header>

	<div class="body prose">
		<h2>Who this is for</h2>
		<ul>
			{#each p.forWho as w}<li>{w}</li>{/each}
		</ul>

		<h2>{p.checks.title}</h2>
		<ul>
			{#each p.checks.items as c}<li>{c}</li>{/each}
		</ul>

		<h2>What you get</h2>
		<ul>
			{#each p.deliverables as d}<li>{d}</li>{/each}
		</ul>

		<h2>Proof</h2>
		<p>
			I built and run <a href="/projects/gerbang-dinas">Gerbang Dinas</a> with AI, an exam-practice platform with 400+
			registered users on Supabase and PostgreSQL with row-level security, and <a href="/projects/minitube-pip">MiniTube PiP</a>, a Chrome
			extension rated 5 stars on the Chrome Web Store.
		</p>
		{#if quote}
			<figure class="quote">
				<blockquote>“{quote.quote}”</blockquote>
				<figcaption>{quote.name}{#if quote.role}, {quote.role}{/if}</figcaption>
			</figure>
		{/if}

		<h2>Questions</h2>
		{#each p.faq as f}
			<h3>{f.q}</h3>
			<p>{f.a}</p>
		{/each}
	</div>

	<aside class="ask">
		<h2>Tell me what’s broken</h2>
		<p>Describe the app and the problem. I reply within 24 hours from Jakarta (UTC+7) with next steps or a fixed quote.</p>
		<a class="btn arrow" href={bookingHref}>{ctaLong}</a>
	</aside>

	<nav class="others" aria-labelledby="others-h">
		<h2 id="others-h">Related services</h2>
		<ul>
			{#each data.others as o}<li><a href={`/services/${o.slug}`}>{o.name}</a></li>{/each}
		</ul>
	</nav>
</article>

<style>
	.page {
		padding-block: var(--space-xl) var(--section-gap-s);
	}
	.crumbs {
		font-size: var(--step--1);
		color: var(--subtext);
		margin-bottom: var(--space-xl);
	}
	.head {
		max-width: 50rem;
	}
	h1 {
		font-size: var(--step-4);
	}
	.facts {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs) var(--space-xl);
		color: var(--subtext);
		margin-top: var(--space-md);
	}
	.facts strong {
		margin-right: var(--space-2xs);
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm);
		margin-top: var(--space-lg);
	}
	.body {
		max-width: 50rem;
		margin-top: var(--space-xl);
	}
	.body h2 {
		font-size: var(--text-section);
		margin-top: var(--space-xl);
	}
	.body h3 {
		font-size: var(--step-1);
		margin-top: var(--space-lg);
	}
	.quote {
		margin: var(--space-lg) 0 0;
		padding-left: var(--space-md);
		border-left: 2px solid var(--line);
	}
	.quote figcaption {
		color: var(--subtext);
		margin-top: var(--space-2xs);
	}
	.ask {
		margin-top: var(--space-2xl);
		padding: var(--space-xl);
		border-radius: var(--r-panel);
		background: var(--column);
		max-width: 50rem;
	}
	.ask h2 {
		font-size: var(--text-section);
	}
	.others {
		margin-top: var(--space-2xl);
	}
	.others h2 {
		font-size: var(--step-1);
	}
</style>
