<script>
	let { data } = $props();
</script>

<div class="content">
	<h1>Everyone, everywhere, all at once.</h1>
	<div class="family-grid">
		{#each data.members as families, i (i)}
			<div class="family-list">
				{#each families as member, i (i)}
					<p>{member.firstName} {member.lastName}</p>
				{/each}
			</div>
		{/each}
	</div>
</div>

<style>
	.content {
		padding: 30px 18px 0;
	}

	h1 {
		font-weight: 500;
	}

	.family-grid {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
		gap: 8px;
	}

	.family-list {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 10px;
		background: var(--neutral-50);
		border: 1px solid var(--neutral-200);
	}

	@media (max-width: 760px) {
		.family-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
