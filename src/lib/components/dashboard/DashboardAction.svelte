<script>
	/**
	 * @typedef {Object} Props
	 * @property {import('$app/types').ResolvedPathname} href
	 * @property {string} [icon]
	 * @property {string} label
	 */

	/** @type {Props} */
	let { href, icon, label } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
<a {href}>
	{#if icon}
		<span aria-hidden="true">{icon}</span>
	{/if}
	{label}
</a>

<style>
	a {
		display: inline-flex;
		min-height: 35px;
		align-items: center;
		gap: 7px;
		padding: 0 12px;
		border-radius: 3px;
		border: 1px solid var(--teal-700);
		background: var(--teal-700);
		color: var(--neutral-50);
		font-family: var(--sans-font);
		font-size: 0.8rem;
		white-space: nowrap;
		transition:
			background 0.3s ease,
			color 0.3s ease;

		span {
			font-size: 1rem;
			font-weight: 500;
		}

		&:hover {
			border-color: var(--teal-900);
			background: var(--teal-900);
		}
	}
</style>
