<script>
	import favicon from '#lib/assets/favicon.svg';
	import Header from '#lib/components/header/Header.svelte';
	import TopBar from '#lib/components/topbar/TopBar.svelte';

	import '#lib/styles/default.css';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Ballet:opsz@16..72&family=Cutive+Mono&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=DM+Serif+Display:ital@0;1&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<div class="shell">
	<Header />
	<main>
		<TopBar />
		{@render children()}
	</main>
</div>

<style>
	.shell {
		display: grid;
		min-height: 100vh;
		grid-template-columns: 200px minmax(0, 1fr);
	}

	main {
		height: 100vh;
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
