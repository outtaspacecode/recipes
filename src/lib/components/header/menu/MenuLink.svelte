<script>
	/**
	 * @typedef {Object} Props
	 * @property {import('$app/types').ResolvedPathname} href
	 * @property {string} icon
	 * @property {string} label
	 * @property {boolean} active
	 */

	/** @type {Props} */
	let { href, icon, label, active } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
<a {href} class={{ active }}>
	<span aria-hidden="true">{icon}</span>
	{label}
</a>

<style>
	a {
		display: flex;
		min-height: 38px;
		align-items: center;
		gap: 12px;
		padding: 0 10px;
		border-radius: 3px;
		color: var(--teal-100);
		font-size: 0.85rem;
		transition:
			background 0.3s ease,
			color 0.3s ease;

		&:hover {
			background: var(--teal-800);
			color: var(--neutral-50);
		}

		span {
			display: grid;
			width: 18px;
			place-items: center;
			color: var(--teal-200);
			font-size: 1rem;
		}
	}

	.active {
		background: var(--teal-700);
	}

	@media (max-width: 760px) {
		a {
			min-height: 31px;
			flex: 0 0 auto;
			gap: 6px;
			padding-inline: 8px;
		}
	}
</style>
