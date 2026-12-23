<script>
	import { resolve } from '$app/paths';

	let { data } = $props();
</script>

<svelte:head>
	<title>Home — Beebe Family Recipes</title>
</svelte:head>

<div class="dashboard">
	<div class="dashboard-head">
		<div>
			<p class="eyebrow"><span></span> Family recipes</p>
			{#if data.member}
				<h1>Welcome back, {data.member.firstName}</h1>
			{:else}
				<h1>Welcome back.</h1>
			{/if}
			<p class="heading">Browse recipes, ingredients, and notes from your collection.</p>
		</div>
		<div class="actions">
			<a href={resolve('/')}>
				<span aria-hidden="true">+</span>
				Add a recipe
			</a>
		</div>
	</div>

	{#if data.member}
		<form method="POST" action="/logout">
			<button type="submit">Log Out</button>
		</form>
	{/if}
</div>

<style>
	.dashboard {
		max-width: 1200px;
		margin: 0 auto;
		padding: 42px 4.2% 56px;
	}

	.dashboard-head {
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

	.heading {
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

		a {
			display: inline-flex;
			min-height: 35px;
			align-items: center;
			gap: 7px;
			padding: 0 12px;
			border: 1px solid var(--teal-600);
			color: var(--teal-700);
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
				background: var(--teal-700);
				color: var(--neutral-50);
			}
		}
	}
</style>
