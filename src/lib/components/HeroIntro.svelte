<script lang="ts">
	import { onMount } from 'svelte';

	// The portrait as a wayang puppet, waving. A click opens the 30-second intro with sound.
	// The still image is the first frame of the loop, so the page never waits for the video.
	const film = '/video/arya-aji-intro.mp4';

	let loop: HTMLVideoElement;
	let dialog: HTMLDialogElement;
	let movie: HTMLVideoElement;
	let canMove = $state(false); // motion allowed and the loop has started once
	let paused = $state(false); // the visitor pressed pause
	let open = $state(false);
	let onScreen = false;
	let retries = 0;

	function sync() {
		if (onScreen && !paused && !open) loop.play().catch(() => {});
		else loop.pause();
	}

	onMount(() => {
		const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
		if (saveData || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const io = new IntersectionObserver(([e]) => {
			onScreen = e.isIntersecting;
			sync();
		});
		// After the page itself has loaded, so the video never competes with the text and the portrait
		const start = () => io.observe(loop);
		if (document.readyState === 'complete') start();
		else addEventListener('load', start, { once: true });
		return () => {
			removeEventListener('load', start);
			io.disconnect();
		};
	});

	function show(e: MouseEvent) {
		// Without JavaScript, or for "open in new tab", the link simply opens the file
		if (e.ctrlKey || e.metaKey || e.shiftKey || !dialog.showModal) return;
		e.preventDefault();
		dialog.showModal();
		open = true;
		sync();
		retries = 0;
		if (movie.error) movie.load();
		movie.currentTime = 0;
		movie.play().catch(() => {});
	}

	// A dropped connection leaves the player stuck: load the film again and carry on from the same place
	function retry() {
		if (!open || retries++ >= 3) return;
		const at = movie.currentTime;
		setTimeout(() => {
			if (!open) return;
			movie.load();
			movie.currentTime = at;
			movie.play().catch(() => {});
		}, 500 * retries);
	}

	function closed() {
		movie.pause();
		open = false;
		sync();
	}

	function toggle() {
		paused = !paused;
		sync();
	}
</script>

<div class="intro">
	<a class="puppet" href={film} onclick={show} aria-label="Watch the 30-second intro video">
		<span class="art">
			<img src="/img/arya-wave.webp" alt="" width="1048" height="920" fetchpriority="high" decoding="async" />
			<video
				bind:this={loop}
				class:ready={canMove}
				onplaying={() => (canMove = true)}
				width="1048"
				height="920"
				muted
				loop
				playsinline
				preload="none"
				aria-hidden="true"
			>
				<source src="/video/arya-wave.webm" type="video/webm" />
				<source src="/video/arya-wave.mp4" type="video/mp4" />
			</video>
		</span>
		<span class="btn ghost watch" aria-hidden="true">
			<svg viewBox="0 0 12 12" width="12" height="12"><path d="M2.5 1.2v9.6L10.8 6z" fill="currentColor" /></svg>
			Watch the intro <span class="len">0:30</span>
		</span>
	</a>
	{#if canMove}
		<button class="pause" type="button" onclick={toggle} aria-label={paused ? 'Play the waving animation' : 'Pause the waving animation'}>
			<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
				{#if paused}<path d="M2.5 1.2v9.6L10.8 6z" fill="currentColor" />{:else}<path d="M2.5 1.5h2.4v9H2.5zM7.1 1.5h2.4v9H7.1z" fill="currentColor" />{/if}
			</svg>
		</button>
	{/if}
</div>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog bind:this={dialog} class="film" aria-label="Intro video" onclose={closed} onclick={(e) => e.target === dialog && dialog.close()}>
	<div class="film-in">
		<button class="btn ghost sm close" type="button" onclick={() => dialog.close()}>Close</button>
		<!-- svelte-ignore a11y_media_has_caption (music only; the words are on screen and described below) -->
		<video bind:this={movie} src={film} poster="/video/intro-poster.webp" width="1920" height="1080" controls playsinline preload="none" onerror={retry} aria-describedby="film-text"></video>
		<p id="film-text" class="visually-hidden">
			A 30-second animated intro with music and no speech. Arya, drawn as an Indonesian shadow puppet, says hi, meets a pile of messy spreadsheets, and uses AI to turn it into a simple web app, a
			dashboard and an automation, checking every step himself. It then shows Gerbang Dinas and MiniTube PiP, and ends on his name and aryaaji.com.
		</p>
	</div>
</dialog>

<style>
	.intro {
		position: absolute;
		z-index: 2;
		right: calc(var(--gutter) * -0.5);
		bottom: 0;
		width: min(58%, 720px, 92svh);
		animation: fade 1.2s var(--ease-out) 200ms both;
	}
	@keyframes fade {
		from {
			opacity: 0;
			transform: translateY(24px);
		}
	}
	.puppet {
		display: block;
		text-decoration: none;
	}
	.puppet:focus-visible {
		outline-offset: -2px;
		border-radius: var(--radius-card);
	}

	/* Greyscale by default, like the rest of the page; colour on hover or focus */
	.art {
		position: relative;
		display: block;
		filter: grayscale(1) brightness(1.025); /* the lift turns the video's almost-white into the page's white */
		transition: filter 400ms var(--ease-out);
		-webkit-mask-image: linear-gradient(to bottom, #000 80%, transparent 99%);
		mask-image: linear-gradient(to bottom, #000 80%, transparent 99%);
	}
	.puppet:hover .art,
	.puppet:focus-visible .art {
		filter: grayscale(0) brightness(1.025);
	}
	.art img,
	.art video {
		width: 100%;
		height: auto;
		aspect-ratio: 1048 / 920;
	}
	.art video {
		position: absolute;
		inset: 0;
		visibility: hidden;
		pointer-events: none; /* clicks and focus belong to the link */
	}
	.art video.ready {
		visibility: visible;
	}

	.watch {
		position: absolute;
		left: 57%;
		top: 54%; /* on the chest, so it is on the first screen of a small laptop too */
		translate: -50% 0;
		box-shadow: var(--shadow-float);
	}
	/* stays white on the dark hoodie, also under the pointer */
	.watch:hover {
		background: var(--color-paper);
		color: var(--color-ink);
	}
	.len {
		font-weight: 500;
		opacity: 0.7;
		font-variant-numeric: tabular-nums;
	}
	.pause {
		position: absolute;
		right: 0;
		bottom: var(--space-lg);
		display: grid;
		place-items: center;
		width: 46px;
		height: 46px;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: transparent;
		color: var(--color-muted);
		cursor: pointer;
	}
	.pause:hover {
		color: var(--color-ink);
		background: var(--color-paper-2);
	}

	.film {
		width: min(100vw - 2 * var(--gutter), 1200px, (100svh - 120px) * 16 / 9);
		max-width: none;
		max-height: none;
		padding: 0;
		border: 0;
		background: transparent;
		overflow: visible;
	}
	.film::backdrop {
		background: rgb(10 10 10 / 0.88);
	}
	.film-in {
		display: grid;
		gap: var(--space-sm);
	}
	.film video {
		width: 100%;
		border-radius: var(--radius-inner);
		background: #000;
	}
	.close {
		justify-self: end;
	}
	:global(html:has(dialog.film[open])) {
		overflow: hidden;
	}

	@media (max-width: 52rem) {
		.intro {
			grid-area: portrait;
			position: relative;
			right: auto;
			justify-self: center;
			width: min(100%, 440px);
			margin-top: var(--space-md);
		}
		.pause {
			bottom: var(--space-xs);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.intro {
			animation: none;
		}
		.art {
			transition: none;
		}
	}
</style>
