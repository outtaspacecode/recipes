<script>
	import SearchBox from './SearchBox.svelte';
</script>

<div class="topbar">
	<SearchBox />
</div>

<style>
	.topbar {
		display: flex;
		height: 66px;
		align-items: center;
		justify-content: space-between;
		gap: 21px;
		padding: 0 4.2%;
		border-bottom: 1px solid var(--neutral-200);
		background: var(--neutral-50);
	}
</style>
