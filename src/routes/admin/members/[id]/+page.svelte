<script>
	import Dashboard from '#lib/components/dashboard/Dashboard.svelte';
	import DashboardGrid from '#lib/components/dashboard/elements/DashboardGrid.svelte';
	import DashboardAction from '#lib/components/dashboard/heading/DashboardAction.svelte';
	import DashboardPanel from '#lib/components/dashboard/panels/DashboardPanel.svelte';
	import Eyebrow from '#lib/components/elements/Eyebrow.svelte';
	import { resolve } from '$app/paths';

	let { data } = $props();

	/** @param {Date} date */
	const formatBirthdate = (date) => {
		return date.toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	};
</script>

{#if data.memberData}
	<Dashboard>
		<div class="header-panel-outer">
			<DashboardPanel>
				<div class="header-panel-inner">
					<span>
						{data.memberData.firstName[0]}{data.memberData.middleName?.[0]}{data.memberData
							.lastName[0]}
					</span>
					<span>
						<Eyebrow text="Member profile" />
						<h1>
							{data.memberData.firstName}
							{data.memberData.lastName}
						</h1>
						<p class="household">{data.memberData.lastName} household</p>
					</span>
					<span class="header-actions">
						{#if data.memberData.role === 'head'}
							<span class="badge">Head of house</span>
						{/if}
						<DashboardAction href={resolve('/')} label="Edit member" />
					</span>
				</div>
			</DashboardPanel>
		</div>

		<DashboardGrid columns={2} gap="20px">
			<DashboardPanel padding="24px">
				<div class="panel-top">
					<Eyebrow text="Personal info" fontSize="0.6rem" />
					<h2>Member details</h2>
				</div>
				<div class="member-details-grid">
					<span>
						<small>First name</small>
						<strong>{data.memberData.firstName}</strong>
					</span>

					<span>
						<small>Household</small>
						<strong>{data.memberData.lastName}</strong>
					</span>

					<span>
						<small>Middle name</small>
						{#if data.memberData.middleName}
							<strong>{data.memberData.middleName}</strong>
						{:else}
							<em>None</em>
						{/if}
					</span>

					<span>
						<small>Role</small>
						<strong>{data.memberData.role === 'head' ? 'Head of house' : 'Member'}</strong>
					</span>

					<span>
						<small>Last name</small>
						<strong>{data.memberData.lastName}</strong>
					</span>

					<span>
						<small>Birthdate</small>
						<strong>{formatBirthdate(data.memberData.birthdate)}</strong>
					</span>
				</div>
			</DashboardPanel>

			<DashboardPanel padding="24px">
				<div class="panel-top">
					<Eyebrow text="Sign-in info" fontSize="0.6rem" />
					<h2>Account details</h2>
				</div>
			</DashboardPanel>
		</DashboardGrid>
	</Dashboard>
{:else}
	<div class="error-message">
		<h1>Member not found</h1>
		<a href={resolve('/admin/members')}>Return to admin dashboard.</a>
	</div>
{/if}

<style>
	.header-panel-outer {
		margin-bottom: 20px;
	}

	.header-panel-inner {
		display: flex;
		align-items: center;
		gap: 20px;
	}

	.header-actions {
		margin-left: auto;
	}

	.panel-top {
		padding-bottom: 14px;
		margin-bottom: 14px;
		border-bottom: 1px solid var(--neutral-200);
	}

	.member-details-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 16px 8px;

		span {
			display: flex;
			flex-direction: column;
		}
	}
</style>
