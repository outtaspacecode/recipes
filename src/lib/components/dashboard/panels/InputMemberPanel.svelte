<script>
	import { resolve } from '$app/paths';
	import DashboardPanel from './DashboardPanel.svelte';

	/**
	 * @typedef {Object} Household
	 * @property {string} id
	 * @property {string} surname
	 */

	/**
	 * @typedef {Object} Props
	 * @property {App.Member} [memberData]
	 * @property {Household[]} households
	 */

	/** @type {Props} */
	let { memberData, households } = $props();

	let isAdmin = $derived(memberData?.isAdmin ?? false);
	let memberRole = $derived(memberData?.role ?? 'member');

	/**
	 * @param {Date} date
	 * @returns {string}
	 */
	const formatDateString = (date) => {
		return [
			date.getFullYear(),
			String(date.getMonth() + 1).padStart(2, '0'),
			String(date.getDate()).padStart(2, '0')
		].join('-');
	};

	const now = new Date();
	const today = formatDateString(now);

	const handleRoleChanged = () => {
		if (memberRole === 'child') isAdmin = false;
	};
</script>

<DashboardPanel padding="0">
	<div class="title-section">
		<span class="icon">+</span>
		<span class="title">
			<h2>
				{#if memberData}
					Edit {memberData.nickname || memberData.firstName}'s Information
				{:else}
					New member details
				{/if}
			</h2>
			<p class="subtitle">Make sure to review info before submitting.</p>
		</span>
		{#if !memberData}
			<span class="badge">New profile</span>
		{/if}
	</div>
	<form method="POST">
		<div class="form-section personal-data">
			<label>
				First name
				<input
					id="first-name"
					name="first-name"
					type="text"
					placeholder="e.g. Reuben"
					value={memberData?.firstName ?? ''}
					required
				/>
			</label>

			<label>
				Nickname
				<input id="nickname" name="nickname" type="text" value={memberData?.nickname ?? ''} />
			</label>

			<label>
				Middle name
				<input
					id="middle-name"
					name="middle-name"
					type="text"
					placeholder="e.g. Leon"
					value={memberData?.middleName ?? ''}
				/>
			</label>

			<label>
				Birthdate
				<input
					id="birthdate"
					name="birthdate"
					type="date"
					max={today}
					value={memberData?.birthdate ? formatDateString(memberData.birthdate) : ''}
					required
				/>
			</label>

			<label>
				Household
				<select id="household" name="household" required>
					<option disabled selected>Select a household...</option>
					{#each households as household, i (i)}
						<option value={household.id}>{household.surname}</option>
					{/each}
				</select>
			</label>
		</div>

		<div class="form-section">
			<label>
				Email address
				<input
					id="email"
					name="email"
					type="email"
					placeholder="name@email.com"
					value={memberData?.email ?? ''}
					disabled={memberRole === 'child'}
					required={memberRole !== 'child'}
				/>
			</label>

			<label>
				Password
				<input
					id="password"
					name="password"
					type="text"
					placeholder="Enter a password"
					value="password"
					disabled={memberRole === 'child'}
					required={memberRole !== 'child'}
				/>
			</label>
		</div>

		<div class="form-section account-options">
			<label>
				Role
				<select id="role" name="role" bind:value={memberRole} onchange={handleRoleChanged} required>
					<option value="member" selected>Member</option>
					<option value="head">Head</option>
					<option value="child">Child</option>
				</select>
			</label>

			<div class={`admin-inputs ${memberRole === 'child' ? 'admin-inputs-disabled' : ''}`}>
				<label class="role-toggle">
					<input
						id="make-admin"
						name="make-admin"
						type="checkbox"
						bind:checked={isAdmin}
						disabled={memberRole === 'child'}
					/>
					<span class="toggle-indicator" aria-hidden="true"></span>
					<span class="role-info">
						<strong>Make admin</strong>
						<small>Create an admin account.</small>
					</span>
				</label>
				{#if isAdmin}
					<div class="confirm-admin-input">
						<label class="sr-only" for="confirm-admin">
							Confirm admin by typing make dash admin
						</label>
						<input
							id="confirm-admin"
							name="confirm-admin"
							type="text"
							placeholder="Confirm admin by typing 'make-admin'"
							pattern="^make-admin$"
						/>
					</div>
				{/if}
			</div>
		</div>

		<div class="form-footer">
			<a class="cancel-link" href={resolve('/admin/members')}>Cancel</a>
			<button type="submit">Add member <span>&rarr;</span></button>
		</div>
	</form>
</DashboardPanel>

<style>
	.title-section {
		display: flex;
		align-items: center;
		padding: 16px 20px;
		gap: 12px;
		background: var(--umber-50);
		border-bottom: 1px solid var(--neutral-200);
	}

	.title {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	h2 {
		font-size: 0.95rem;
		font-weight: 400;
	}

	.subtitle {
		font-size: 0.75rem;
		color: var(--umber-500);
		font-family: var(--sans-font);
	}

	.badge {
		margin-left: auto;
		padding: 5px 9px;
		background: var(--teal-50);
		font-size: 0.7rem;
		color: var(--teal-500);
		border: 1px solid var(--teal-300);
		border-radius: 999px;
		font-family: var(--sans-font);
	}

	.icon {
		width: 45px;
		height: 45px;
		border-radius: 50%;
		background: var(--teal-100);
		color: var(--teal-500);
		font-size: 1.3rem;
		display: grid;
		place-items: center;
	}

	.form-section {
		display: grid;
		grid-template-columns: 1fr 1fr;
		column-gap: 30px;
		margin: 18px 22px;

		&:not(.account-options) {
			border-bottom: 1px solid var(--neutral-100);
		}
	}

	label {
		display: flex;
		flex-direction: column;
		font-family: var(--sans-font);
		font-size: 0.65rem;
		font-weight: 600;
	}

	input:not([type='checkbox']),
	select {
		background: var(--neutral-50);
		border-radius: 3px;
		border: 1px solid var(--neutral-300);
		height: 40px;
		margin: 5px 0 18px;
		padding: 0 11px;
		font-size: 0.8rem;
		font-family: var(--sans-font);
		transition:
			border-color 0.3s ease,
			box-shadow 0.3s ease;

		&:focus {
			outline: none;
			border-color: var(--teal-500);
			box-shadow: 0 0 0 3px rgb(from var(--teal-500) r g b / 15%);
		}

		&::placeholder {
			color: var(--umber-500);
			opacity: 1;
		}

		&:disabled {
			cursor: not-allowed;
			background: var(--neutral-200);
		}
	}

	select {
		appearance: none;
		padding-right: 2rem;
		background-image:
			linear-gradient(45deg, transparent 50%, var(--teal-700) 50%),
			linear-gradient(135deg, var(--teal-700) 50%, transparent 50%);
		background-position:
			calc(100% - 0.95rem) 1.1rem,
			calc(100% - 0.65rem) 1.1rem;
		background-repeat: no-repeat;
		background-size:
			0.3rem 0.3rem,
			0.3rem 0.3rem;
	}

	.admin-inputs {
		display: inline-flex;
		align-items: center;
		flex-direction: row;
		gap: 12px;
		border: 1px solid var(--neutral-200);
		border-radius: 3px;
		padding: 0 10px;
	}

	.role-toggle {
		height: 100%;
		cursor: pointer;
		display: inline-flex;
		align-items: center;
		flex-direction: row;
		gap: 10px;
	}

	.role-toggle input {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.toggle-indicator {
		position: relative;
		width: 30px;
		height: 17px;
		flex: 0 0 auto;
		border: 1px solid var(--neutral-300);
		border-radius: 999px;
		background: var(--neutral-100);
		transition:
			background 0.3s ease,
			border-color 0.3s ease;

		&::after {
			position: absolute;
			top: 1.2px;
			left: 2px;
			width: 12px;
			height: 12px;
			border-radius: 50%;
			background: var(--neutral-50);
			box-shadow: 0 1px 2px rgb(from var(--umber-950) r g b / 18%);
			content: '';
			transition: transform 0.3s ease;
		}
	}

	.role-toggle input:checked + .toggle-indicator {
		border-color: var(--teal-600);
		background: var(--teal-600);
	}

	.role-toggle input:checked + .toggle-indicator::after {
		transform: translateX(12px);
	}

	.role-info {
		display: flex;
		flex-direction: column;
		gap: 3px;

		strong {
			font-weight: 700;
			font-size: 0.7rem;
		}

		small {
			color: var(--umber-500);
			font-size: 0.6rem;
		}
	}

	.confirm-admin-input {
		flex: 1;

		input {
			width: 100%;
			margin: 0;
		}
	}

	.admin-inputs-disabled {
		background: var(--neutral-200);
		cursor: not-allowed;

		.role-toggle {
			cursor: inherit;
		}

		.toggle-indicator {
			background: var(--neutral-400);

			&::after {
				background: var(--neutral-200);
			}
		}
	}

	.form-footer {
		border-top: 1px solid var(--neutral-200);
		padding: 16px 20px;
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 16px;
	}

	.cancel-link {
		font-family: var(--sans-font);
		font-size: 0.8rem;
		padding: 5px;

		&:hover {
			color: var(--amber-700);
		}
	}

	button[type='submit'] {
		display: inline-flex;
		min-height: 35px;
		align-items: center;
		gap: 7px;
		padding: 0 12px;
		border-radius: 3px;
		border: 1px solid var(--teal-700);
		background: var(--teal-700);
		color: var(--neutral-50);
		font-family: var(--sans-font);
		font-size: 0.8rem;
		white-space: nowrap;
		transition:
			background 0.3s ease,
			color 0.3s ease;

		span {
			font-size: 1rem;
			font-weight: 500;
		}

		&:hover {
			border-color: var(--teal-900);
			background: var(--teal-900);
		}
	}

	@media (max-width: 1050px) {
		.admin-inputs {
			flex-direction: column;
			padding: 10px;

			& > label,
			& > div {
				width: 100%;
			}
		}
	}
</style>
