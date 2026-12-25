<script>
	let { data } = $props();
</script>

{#if data.memberData}
	<p>{data.memberData.firstName} {data.memberData.middleName ?? ''} {data.memberData.lastName}</p>
{:else}
	<h1>Error: Member not found.</h1>
{/if}
