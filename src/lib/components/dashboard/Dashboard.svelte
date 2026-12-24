<script>
	/** @type {{ children?: import('svelte').Snippet }} */
	let { children } = $props();
</script>

<div>
	{@render children?.()}
</div>

<style>
	div {
		max-width: 1200px;
		margin: 0 auto;
		padding: 42px 4.2% 56px;
	}
</style>
