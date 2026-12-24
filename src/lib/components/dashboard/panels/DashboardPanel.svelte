<script>
	/**
	 * @typedef {Object} Props
	 * @property {import('svelte').Snippet} [children]
	 * @property {string} [padding]
	 */

	/** @type {Props} */
	let { children, padding = '16px' } = $props();
</script>

<div style:padding>
	{@render children?.()}
</div>

<style>
	div {
		background: var(--neutral-50);
		border: 1px solid var(--neutral-200);
	}
</style>
