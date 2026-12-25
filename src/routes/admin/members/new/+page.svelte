<script>
	import Dashboard from '#lib/components/dashboard/Dashboard.svelte';
	import DashboardHeading from '#lib/components/dashboard/heading/DashboardHeading.svelte';
	import DashboardPanel from '#lib/components/dashboard/panels/DashboardPanel.svelte';

	let { data } = $props();
</script>

<Dashboard>
	<DashboardHeading
		eyebrow="Directory"
		heading="Welcome to the family."
		intro="Add someone to the family directory and choose which family they belong to."
	/>
	<DashboardPanel padding="0">
		<div class="title-section">
			<span class="icon">+</span>
			<span class="title">
				<h2>New member details</h2>
				<p class="subtitle">Don't forget to review info before submitting.</p>
			</span>
			<span class="badge">New profile</span>
		</div>
		<form method="POST">
			<div class="form-section personal-data">
				<label>
					First name
					<input id="first-name" name="first-name" type="text" placeholder="e.g. Reuben" required />
				</label>

				<label>
					Nickname
					<input id="nickname" name="nickname" type="text" />
				</label>

				<label>
					Middle name
					<input id="middle-name" name="middle-name" type="text" placeholder="e.g. Leon" required />
				</label>

				<label>
					Birthdate
					<input id="birthdate" name="birthdate" type="date" required />
				</label>

				<label>
					Household
					<select>
						<option disabled selected>Select a household...</option>
						{#each data.households as household, i (i)}
							<option value={household.id}>{household.surname}</option>
						{/each}
					</select>
				</label>
			</div>

			<div class="form-section">
				<label>
					Email address
					<input id="email" name="email" type="email" placeholder="name@email.com" required />
				</label>

				<label>
					Password
					<input
						id="password"
						name="password"
						type="text"
						placeholder="Enter a password"
						value="password"
					/>
				</label>
			</div>

			<button type="submit">Add member &rarr;</button>
		</form>
	</DashboardPanel>
</Dashboard>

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

		&:not(:last-of-type) {
			border-bottom: 1px solid var(--neutral-200);
		}
	}

	label {
		display: flex;
		flex-direction: column;
		font-family: var(--sans-font);
		font-size: 0.65rem;
		font-weight: 600;
	}

	input,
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
			color: var(--umber-400);
			opacity: 1;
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
</style>
