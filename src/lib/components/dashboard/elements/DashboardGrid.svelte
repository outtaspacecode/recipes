<script>
	/**
	 * @typedef {Object} Props
	 * @property {import('svelte').Snippet} [children]
	 * @property {number} [rows]
	 * @property {number} [columns]
	 * @property {string} [gap]
	 */

	/** @type {Props} */
	let { children, rows, columns, gap = '16px' } = $props();
</script>

<div
	style:display="grid"
	style:grid-template-rows={rows ? `repeat(${rows}, 1fr)` : undefined}
	style:grid-template-columns={columns ? `repeat(${columns}, 1fr)` : undefined}
	style:gap
>
	{@render children?.()}
</div>

<style>
	@media (max-width: 760px) {
		div {
			grid-template-columns: 1fr !important;
		}
	}
</style>
