<script>
	let { data } = $props();
</script>

<svelte:head>
	<title>{data.memberData?.firstName} {data.memberData?.lastName} — Beebe Family Recipes</title>
</svelte:head>

<h1>{data.memberData?.firstName} {data.memberData?.lastName}</h1>
