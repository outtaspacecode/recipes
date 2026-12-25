<script>
	import favicon from '#lib/assets/favicon.svg';
	import Header from '#lib/components/header/Header.svelte';
	import TopBar from '#lib/components/topbar/TopBar.svelte';

	import '#lib/styles/default.css';
	import { page } from '$app/state';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Ballet:opsz@16..72&family=Cutive+Mono&family=Merriweather:ital,opsz,wght@0,18..144,300..900;1,18..144,300..900&family=Noto+Sans:ital,wght@0,100..900;1,100..900&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

{#if page.url.pathname === '/login'}
	<main>
		{@render children()}
	</main>
{:else}
	<div class="shell">
		<Header />
		<main>
			<TopBar />
			{@render children()}
		</main>
	</div>
{/if}

<style>
	.shell {
		display: grid;
		min-height: 100vh;
		grid-template-columns: 200px minmax(0, 1fr);
	}

	main {
		min-height: 100vh;
	}

	@media (max-width: 1050px) {
		.shell {
			grid-template-columns: 185px minmax(0, 1fr);
		}
	}

	@media (max-width: 760px) {
		.shell {
			display: block;
		}
	}
</style>
