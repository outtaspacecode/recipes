<script>
	import { resolve } from '$app/paths';

	import Dashboard from '#lib/components/dashboard/Dashboard.svelte';
	import DashboardAction from '#lib/components/dashboard/heading/DashboardAction.svelte';
	import DashboardHeading from '#lib/components/dashboard/heading/DashboardHeading.svelte';
	import DashboardGrid from '#lib/components/dashboard/elements/DashboardGrid.svelte';
	import DashboardSection from '#lib/components/dashboard/elements/DashboardSection.svelte';
	import HouseholdPanel from '#lib/components/dashboard/panels/HouseholdPanel.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Member Access — Beebe Family Recipes</title>
</svelte:head>

<Dashboard>
	<DashboardHeading
		eyebrow="directory"
		heading="Our people."
		intro="Everyone has a place at the table. Browse members by household."
	>
		{#snippet actions()}
			<DashboardAction href={resolve('/admin/members/new')} icon="+" label="Add a member" />
		{/snippet}
	</DashboardHeading>

	<DashboardSection
		eyebrow="The family, together"
		title="Households"
		subtext={`${data.members.length} ${data.members.length === 1 ? 'household' : 'households'}`}
	>
		<DashboardGrid columns={2}>
			{#each data.members as household, i (i)}
				<HouseholdPanel {household} />
			{/each}
		</DashboardGrid>
	</DashboardSection>
</Dashboard>
