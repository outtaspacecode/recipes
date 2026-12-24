<script>
	import { resolve } from '$app/paths';

	import Dashboard from '#lib/components/dashboard/Dashboard.svelte';
	import DashboardAction from '#lib/components/dashboard/DashboardAction.svelte';
	import DashboardHeading from '#lib/components/dashboard/DashboardHeading.svelte';
</script>

<Dashboard>
	<DashboardHeading
		eyebrow="directory"
		heading="Our people."
		intro="Everyone has a place at the table. Browse members by household."
	>
		{#snippet actions()}
			<DashboardAction href={resolve('/')} icon="+" label="Add a member" />
		{/snippet}
	</DashboardHeading>
</Dashboard>
