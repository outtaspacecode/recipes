<script>
	import { resolve } from '$app/paths';
	import DashboardPanel from './DashboardPanel.svelte';

	/** @type {{ household: App.Member[] }}*/
	let { household } = $props();
</script>

<DashboardPanel padding="0">
	<div class="panel-title">
		<h3>{household[0].lastName} Household</h3>
		<p class="member-count">{household.length} {household.length === 1 ? 'member' : 'members'}</p>
	</div>
	<div data-sveltekit-preload-data="false">
		{#each household as member, i (i)}
			<a class="member-link" href={resolve('/admin/members/[id]', { id: member.id })}>
				<span class="member-avatar">
					{member.firstName[0]}{member.middleName?.[0]}{member.lastName[0]}
				</span>
				<p class="member-name">{member.firstName} {member.lastName}</p>
				{#if member.role === 'head'}
					<span class="member-role">Head of house</span>
				{/if}
			</a>
		{/each}
	</div>
</DashboardPanel>

<style>
	.panel-title {
		background: var(--umber-50);
		border-bottom: 1px solid var(--neutral-200);
		padding: 14px 16px;
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	h3 {
		font-size: 1rem;
		font-weight: 500;
	}

	.member-count {
		font-size: 0.65rem;
	}

	.member-link {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 9px 14px;
		min-height: 65px;

		&:hover {
			background: var(--amber-100);
		}
	}

	.member-avatar {
		width: 32px;
		height: 32px;
		border-radius: 50%;
		background: var(--teal-100);
		display: grid;
		place-items: center;
		font-size: 0.65rem;
		font-family: var(--sans-font);
		font-weight: 600;
		color: var(--teal-400);
	}

	.member-name {
		font-size: 0.85rem;
	}

	.member-role {
		margin-left: auto;
		background: var(--amber-50);
		border: 1px solid var(--amber-200);
		border-radius: 999px;
		padding: 5px 9px;
		font-family: var(--sans-font);
		font-size: 0.6rem;
		color: var(--neutral-500);
	}
</style>
