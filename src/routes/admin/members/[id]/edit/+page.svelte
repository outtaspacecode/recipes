<script>
	import Dashboard from '#lib/components/dashboard/Dashboard.svelte';
	import InputMemberPanel from '#lib/components/dashboard/panels/InputMemberPanel.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>
		Edit
		{data.memberData?.nickname ? data.memberData?.nickname : data.memberData?.firstName}'s Info —
		Beebe Family Recipes
	</title>
</svelte:head>

{#if data.memberData}
	<Dashboard>
		<InputMemberPanel memberData={data.memberData} households={data.households} />
	</Dashboard>
{/if}
