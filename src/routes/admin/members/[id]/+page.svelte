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

	/** @param {string} str */
	const capilitalize = (str) => {
		return str[0].toUpperCase() + str.slice(1);
	};
</script>

<svelte:head>
	<title>
		{data.memberData?.nickname ? data.memberData?.nickname : data.memberData?.firstName}'s Info —
		Beebe Family Recipes
	</title>
</svelte:head>

{#if data.memberData}
	<Dashboard>
		<div class="header-panel-outer">
			<DashboardPanel>
				<div class="header-panel-inner">
					<span class="avatar">
						{data.memberData.firstName[0]}{data.memberData.middleName?.[0]}{data.memberData
							.lastName[0]}
					</span>
					<span class="title-info">
						<Eyebrow text="Member profile" />
						<h1>
							{data.memberData.firstName}
							{data.memberData.lastName}
						</h1>
						<p class="household">{data.memberData.lastName} household</p>
					</span>
					<span class="header-actions">
						{#if data.memberData.isAdmin}
							<span class="badge badge-teal">Admin</span>
						{/if}
						{#if data.memberData.role === 'head'}
							<span class="badge badge-gold">Head of house</span>
						{/if}
						<DashboardAction
							href={resolve('/admin/members/[id]/edit', { id: data.memberData.id })}
							label="Edit member"
						/>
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
						<small>Preferred name</small>
						{#if data.memberData.nickname}
							<strong>{data.memberData.nickname}</strong>
						{:else}
							<em>None</em>
						{/if}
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
						<strong>
							{data.memberData.role === 'head'
								? 'Head of house'
								: capilitalize(data.memberData.role)}
						</strong>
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
		gap: 18px;
		min-height: 120px;
	}

	.avatar {
		width: 50px;
		aspect-ratio: 1 / 1;
		background-color: var(--teal-100);
		border-radius: 50%;
		display: grid;
		place-items: center;
		color: var(--teal-500);
		font-size: 0.85rem;
		padding: 10px;
	}

	.title-info {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	h1 {
		font-size: 1.5rem;
		font-weight: 500;
	}

	.household {
		font-size: 0.75rem;
		font-family: var(--sans-font);
		text-transform: uppercase;
		color: var(--umber-500);
	}

	.header-actions {
		margin-left: auto;
		display: flex;
		gap: 14px;
		align-items: center;
	}

	.badge {
		border-radius: 999px;
		padding: 5px 10px;
		font-family: var(--sans-font);
		font-size: 0.65rem;
	}

	.badge-gold {
		background: var(--amber-50);
		border: 1px solid var(--amber-200);
		color: var(--neutral-500);
		overflow: hidden;
		white-space: nowrap;
	}

	.badge-teal {
		background: var(--teal-50);
		border: 1px solid var(--teal-200);
		color: var(--teal-400);
	}

	.panel-top {
		padding-bottom: 14px;
		margin-bottom: 14px;
		border-bottom: 1px solid var(--neutral-200);
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	h2 {
		font-size: 1.3rem;
		font-weight: 500;
	}

	.member-details-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 16px 8px;

		span {
			display: flex;
			flex-direction: column;
			gap: 1px;

			small {
				font-size: 0.6rem;
				text-transform: uppercase;
				font-family: var(--sans-font);
			}

			em,
			strong {
				font-weight: 500;
				font-size: 0.85rem;
			}
		}
	}

	@media (max-width: 1050px) {
		.header-panel-inner {
			gap: 12px;
		}

		.header-actions {
			gap: 8px;
		}

		.badge {
			font-size: 0.6rem;
		}

		.avatar {
			width: 40px;
			font-size: 0.65rem;
		}
	}

	@media (max-width: 760px) {
		.header-panel-inner {
			flex-wrap: wrap;
		}

		.header-actions {
			flex-direction: row-reverse;
			margin-inline: 0;
		}
	}
</style>
