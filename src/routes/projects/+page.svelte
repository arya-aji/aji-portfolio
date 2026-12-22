<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import WorkCard from '$lib/components/WorkCard.svelte';
	import { work } from '$lib/data/work';

</script>

<Seo
	title="Projects: a live SaaS and a Chrome extension"
	description="Case studies from Arya Aji Kusuma: Gerbang Dinas, a live exam-practice platform with 400+ registered users; and MiniTube PiP, a 5-star Chrome extension."
/>

<section class="wrap page">
	<header class="intro">
		<p class="eyebrow">Projects</p>
		<h1>Things I’ve built</h1>
		<p class="lede">
			Products I’ve shipped and still run: a live exam-practice SaaS and a Chrome extension.
		</p>
	</header>
	<div class="grid">
		{#each work as item}
			<WorkCard {item} headingLevel={2} />
		{/each}
	</div>
</section>

<style>
	.page {
		padding-block: var(--space-2xl) var(--section-gap-s);
	}
	.intro {
		margin-bottom: var(--space-2xl);
	}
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
</style>
