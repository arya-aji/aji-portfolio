<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo title="Page not found" description="This page could not be found." noindex />

<section class="wrap page prose">
	<h1>This page does not exist</h1>
	<p class="lede">The link may be old, or the address has a typo.</p>
	<p><a class="btn" href="/">Go to the homepage</a> <a href="/projects">See projects</a></p>
</section>

<style>
	.page {
		padding-block: var(--space-2xl) var(--section-gap-s);
	}
</style>
