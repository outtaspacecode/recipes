<script>
	let searchTerm = $state('');

	/** @type {HTMLInputElement} */
	let input;

	const handleKeydown = (/** @type {KeyboardEvent} */ e) => {
		if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;

		const selector = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
		if (e.target instanceof Element && e.target.closest(selector)) return;

		e.preventDefault();
		input.focus();
	};
</script>

<svelte:window onkeydown={handleKeydown} />

<label class="search-box">
	<span class="search-icon" aria-hidden="true">⌕</span>
	<span class="sr-only">Search family recipes</span>
	<input
		id="search"
		type="search"
		bind:value={searchTerm}
		bind:this={input}
		placeholder="Find a recipe"
	/>
	{#if searchTerm}
		<button
			class="search-clear"
			type="button"
			aria-label="Clear search"
			onclick={() => {
				searchTerm = '';
			}}
		>
			<span aria-hidden="true">×</span>
		</button>
	{/if}
	<kbd>/</kbd>
</label>

<style>
	.search-box {
		display: flex;
		width: min(470px, 55%);
		height: 34px;
		align-items: center;
		gap: 8px;
		padding: 0 10px;
		border: 1px solid var(--neutral-200);
		background: var(--neutral-50);
		color: var(--umber-700);
	}

	.search-icon {
		color: var(--teal-600);
		font-size: 1.1rem;
		line-height: 1;
	}

	input {
		width: 100%;
		min-width: 0;
		border: 0;
		outline: 0;
		background: transparent;
		color: var(--umber-900);
		font-family: var(--sans-font);
		font-size: 0.8rem;

		&::placeholder {
			color: var(--umber-500);
			opacity: 1;
		}

		&::-webkit-search-cancel-button {
			-webkit-appearance: none;
			display: none;
		}
	}

	.search-clear {
		display: grid;
		width: 19px;
		height: 19px;
		flex: 0 0 auto;
		place-items: center;
		border: 0;
		border-radius: 50%;
		background: transparent;
		color: var(--teal-600);
		font-family: var(--sans-font);
		font-size: 1.2rem;
		font-weight: 300;
		line-height: 0.5;

		&:hover {
			background: var(--teal-900);
			color: var(--neutral-100);
		}
	}

	kbd {
		display: grid;
		width: 18px;
		height: 18px;
		flex: 0 0 auto;
		place-items: center;
		border: 1px solid var(--neutral-200);
		color: var(--umber-600);
		font-family: var(--sans-font);
		font-size: 0.7rem;
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		clip-path: inset(50%);
	}

	@media (max-width: 760px) {
		.search-box {
			flex: 1;
		}
	}
</style>
