<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { servicePages } from '$lib/data/servicePages';
	import { services } from '$lib/data/services';
	import { site, bookingHref, ctaLong } from '$lib/site';

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name: 'Services by Arya Aji Kusuma',
		itemListElement: [
			...services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${site.url}/services#${s.id}`, name: s.title })),
			...servicePages.map((s, i) => ({
				'@type': 'ListItem',
				position: services.length + i + 1,
				url: `${site.url}/services/${s.slug}`,
				name: s.name
			}))
		]
	};
</script>

<Seo
	title="Services: web apps, dashboards and automations built with AI"
	description="Services by Arya Aji Kusuma: simple web apps, dashboards, workflow automation, AI features with a human check, browser extensions, and finishing apps built with AI tools."
	{jsonLd}
/>

<section class="wrap page">
	<header class="head">
		<h1>Services</h1>
		<p class="lede">
			I use AI to help you solve problems: repetitive work, messy data and slow processes become simple web apps,
			dashboards and automations. You tell me the problem, I plan it, build it with AI and check every step myself.
		</p>
	</header>

	<ol class="list">
		{#each services as s, i}
			<li id={s.id}>
				<span class="idx">{String(i + 1).padStart(2, '0')}</span>
				<div>
					<h2>{s.title}</h2>
					<p>{s.pitch}</p>
					<p class="meta">{s.timeline} · {s.price}</p>
				</div>
			</li>
		{/each}
	</ol>

	<div class="prose more">
		<h2>Already have an app?</h2>
		<ul>
			{#each servicePages as s}<li><a href={`/services/${s.slug}`}><strong>{s.name}</strong></a>: {s.description} <span class="meta">{s.timeline}.</span></li>{/each}
		</ul>
	</div>

	<p class="links"><a class="btn arrow" href={bookingHref}>{ctaLong}</a></p>
</section>

<style>
	.page {
		padding-block: var(--space-xl) var(--section-gap-s);
	}
	.head {
		max-width: 50rem;
	}
	h1 {
		font-size: var(--step-4);
	}
	.list {
		list-style: none;
		padding: 0;
		margin: var(--space-xl) 0;
		border-top: 1px solid var(--line);
		max-width: 56rem;
	}
	.list li {
		display: grid;
		grid-template-columns: 3rem 1fr;
		gap: var(--space-md);
		padding-block: var(--space-lg);
		border-bottom: 1px solid var(--line);
	}
	.idx {
		color: var(--subtext);
		font-variant-numeric: tabular-nums;
	}
	.list h2 {
		font-size: var(--text-title);
		margin: 0 0 var(--space-2xs);
	}
	.meta {
		color: var(--subtext);
	}
	.more {
		max-width: 50rem;
	}
	.more h2 {
		font-size: var(--step-1);
	}
	.links {
		margin-top: var(--space-xl);
	}
</style>
