<script>
	import { resolve } from '$app/paths';

	import Dashboard from '#lib/components/dashboard/Dashboard.svelte';
	import DashboardAction from '#lib/components/dashboard/heading/DashboardAction.svelte';
	import DashboardHeading from '#lib/components/dashboard/heading/DashboardHeading.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Home — Beebe Family Recipes</title>
</svelte:head>

<Dashboard>
	<DashboardHeading
		eyebrow="Family recipes"
		heading={data.member
			? `Welcome back, ${data.member.nickname ? data.member.nickname : data.member.firstName}`
			: 'Welcome back.'}
		intro="Browse recipes, ingredients, and notes from your collection."
	>
		{#snippet actions()}
			<DashboardAction href={resolve('/')} icon="+" label="Add a recipe" />
		{/snippet}
	</DashboardHeading>
</Dashboard>
