<script>
	import { page } from '$app/state';
	import SearchBox from './SearchBox.svelte';
</script>

<div class="topbar" style:justify-content={page.url.pathname === '/' ? 'end' : 'space-between'}>
	{#if page.url.pathname !== '/'}
		<SearchBox />
	{/if}
	{#if page.data.member}
		<form method="POST" action="/logout">
			<button type="submit">Sign out</button>
		</form>
	{/if}
</div>

<style>
	.topbar {
		display: flex;
		height: 66px;
		align-items: center;
		gap: 21px;
		padding: 0 4.2%;
		border-bottom: 1px solid var(--neutral-200);
		background: var(--neutral-50);
	}

	button {
		padding: 5px 0;
		border: 0;
		background: transparent;
		color: var(--teal-700);
		font-family: var(--sans-font);
		font-size: 0.75rem;

		&:hover {
			color: var(--teal-500);
		}
	}
</style>
