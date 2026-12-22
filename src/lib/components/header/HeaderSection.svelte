<script>
	/** @type {{label: string, children?: import('svelte').Snippet}} */
	let { label, children } = $props();
</script>

<div>
	<p>{label}</p>
	{@render children?.()}
</div>

<style>
	div {
		margin-bottom: 34px;
	}

	p {
		margin: 0 0 12px 10px;
		color: var(--teal-300);
		font-family: var(--sans-font);
		font-size: 0.65rem;
		font-weight: 600;
		letter-spacing: 0.15em;
		text-transform: uppercase;
	}

	@media (max-width: 760px) {
		div {
			margin: 0;
		}

		p {
			display: none;
		}
	}
</style>
