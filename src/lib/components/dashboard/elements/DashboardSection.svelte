<script>
	/**
	 * @typedef {Object} Props
	 * @property {import('svelte').Snippet} [children]
	 * @property {string} [eyebrow]
	 * @property {string} title
	 * @property {string} [subtext]
	 */

	/** @type {Props} */
	let { children, eyebrow, title, subtext } = $props();
</script>

<section>
	<div class="heading">
		<div class="section-title">
			{#if eyebrow}
				<p class="eyebrow"><span></span> {eyebrow}</p>
			{/if}
			<h2>{title}</h2>
		</div>
		<div class="subtext">
			{#if subtext}
				<p>{subtext}</p>
			{/if}
		</div>
	</div>
	{@render children?.()}
</section>

<style>
	.heading {
		border-bottom: 1px solid var(--neutral-300);
		margin-bottom: 16px;
		padding: 10px 0;
		display: flex;
		gap: 22px;
		align-items: flex-end;
		justify-content: space-between;
	}

	.eyebrow {
		color: var(--teal-700);
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: var(--sans-font);
		font-size: 0.6rem;
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 1.5px;

		span {
			width: 18px;
			height: 1px;
			background: var(--amber-400);
		}
	}

	h2 {
		font-size: 23px;
		font-weight: 500;
		padding-top: 6px;
	}

	.subtext p {
		font-size: 0.7rem;
		font-family: var(--sans-font);
		color: var(--umber-600);
	}
</style>
