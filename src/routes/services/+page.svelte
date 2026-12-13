<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { servicePages } from '$lib/data/servicePages';
	import { services } from '$lib/data/services';
	import { site, bookingHref, ctaLong } from '$lib/site';

	const others = services.filter((s) => s.id !== 'rescue');

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name: 'Services by Arya Aji Kusuma',
		itemListElement: servicePages.map((s, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			url: `${site.url}/services/${s.slug}`,
			name: s.name
		}))
	};
</script>

<Seo
	title="Services: Next.js and Supabase rescue, audits and fixes"
	description="Freelance Next.js and Supabase services by Arya Aji Kusuma: take over and fix an existing app, a Supabase security audit, and fixing apps built with Lovable, Bolt or v0."
	{jsonLd}
/>

<section class="wrap page">
	<header class="head">
		<h1>Services</h1>
		<p class="lede">
			I take over, fix and harden Next.js and Supabase apps for small teams. Every project starts with a short audit,
			so you know the real state of the app before you commit to a bigger budget.
		</p>
	</header>

	<ol class="list">
		{#each servicePages as s, i}
			<li>
				<span class="idx">{String(i + 1).padStart(2, '0')}</span>
				<div>
					<h2><a href={`/services/${s.slug}`}>{s.name}</a></h2>
					<p>{s.description}</p>
					<p class="meta">{s.timeline} · {s.price}</p>
				</div>
			</li>
		{/each}
	</ol>

	<div class="prose more">
		<h2>Also available</h2>
		<ul>
			{#each others as o}<li><strong>{o.title}</strong>: {o.pitch} <span class="meta">{o.timeline}, {o.price.toLowerCase()}.</span></li>{/each}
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
