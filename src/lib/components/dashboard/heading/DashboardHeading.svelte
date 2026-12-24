<script>
	/**
	 * @typedef {Object} Props
	 * @property {string} [eyebrow]
	 * @property {string} heading
	 * @property {string} [intro]
	 * @property {import('svelte').Snippet} [actions]
	 */

	/** @type {Props} */
	let { eyebrow, heading, intro, actions } = $props();
</script>

<div class="header">
	<div>
		{#if eyebrow}
			<p class="eyebrow"><span></span> {eyebrow}</p>
		{/if}
		<h1>{heading}</h1>
		{#if intro}
			<p class="intro">{intro}</p>
		{/if}
	</div>
	<div class="actions">
		{@render actions?.()}
	</div>
</div>

<style>
	.header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 28px;
		margin-bottom: 28px;
	}

	.eyebrow {
		color: var(--teal-700);
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: var(--sans-font);
		font-size: 0.65rem;
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 1.5px;

		span {
			width: 18px;
			height: 1px;
			background: var(--amber-400);
		}
	}

	.intro {
		margin-top: 9px;
		color: var(--umber-700);
		font-size: 0.9rem;
		line-height: 1.6;
	}

	h1 {
		margin-top: 10px;
		font-size: clamp(1.8rem, 3.5vw, 3rem);
		font-weight: 400;
		line-height: 1.15;
	}

	.actions {
		display: flex;
		align-items: center;
		gap: 12px;
		flex: 0 0 auto;
	}
</style>
