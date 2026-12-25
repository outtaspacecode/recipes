<script>
	/** @type {{ text: string, fontSize?: string }}*/
	let { text, fontSize = '0.65rem' } = $props();
</script>

<p style:font-size={fontSize}><span></span> {text}</p>

<style>
	p {
		color: var(--teal-700);
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: var(--sans-font);
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 1.5px;

		span {
			width: 18px;
			height: 1px;
			background: var(--amber-400);
		}
	}
</style>
