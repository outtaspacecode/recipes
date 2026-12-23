<script>
	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();
</script>

<div>
	{@render children()}
</div>

<style>
	div {
		display: flex;
		flex-direction: column;
		gap: 3px;
		font-family: var(--sans-font);
	}

	@media (max-width: 760px) {
		div {
			flex-direction: row;
			gap: 4px;
			overflow-x: auto;
			padding: 9px 0;
			border-top: 1px solid var(--teal-700);
		}
	}
</style>
