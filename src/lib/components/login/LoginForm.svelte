<script>
	let { form, redirectTo, dbUp } = $props();
</script>

<div class="login-panel">
	<div class="heading">
		<p class="eyebrow"><span></span> Family members</p>
		<h2>Welcome back</h2>
		<p>Sign in to open your recipe book.</p>

		{#if !dbUp}
			<div class="db-error">
				<em>We're sorry, the site seems to be unresponsive. Please try again later.</em>
			</div>
		{/if}
	</div>

	<form method="POST" class="login-form">
		<input type="hidden" name="redirectTo" value={redirectTo} />
		<label for="email">Email address</label>
		<input
			id="email"
			name="email"
			type="email"
			autocomplete="email"
			placeholder="you@example.com"
			value={form?.email}
			disabled={!dbUp}
			required
		/>

		<label for="password">Password</label>
		<input
			id="password"
			name="password"
			type="password"
			autocomplete="current-password"
			placeholder="Your password"
			disabled={!dbUp}
			required
		/>

		<label class="remember">
			<input type="checkbox" name="remember" checked />
			<span>Keep me signed in</span>
		</label>

		<button type="submit" disabled={!dbUp}>Sign in <span aria-hidden="true">&rarr;</span></button>
	</form>
</div>

<style>
	.login-panel {
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding: 56px clamp(28px, 6vw, 70px);
	}

	.eyebrow {
		color: var(--teal-700);
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: var(--sans-font);
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.4px;
		text-transform: uppercase;

		span {
			width: 17px;
			height: 1px;
			background: var(--amber-300);
		}
	}

	h2 {
		margin-top: 11px;
		font-size: 2rem;
		font-weight: 400;
		letter-spacing: -1px;
	}

	.heading > p:last-child {
		margin-top: 6px;
		color: var(--umber-600);
		font-size: 0.9rem;
		line-height: 1.6;
	}

	.db-error {
		margin-top: 18px;

		em {
			font-size: 0.9rem;
			color: var(--amber-600);
		}
	}

	.login-form {
		display: flex;
		flex-direction: column;
		margin-top: 28px;
	}

	label {
		margin: 0 0 6px;
		color: var(--umber-800);
		font-size: 0.85rem;
		font-weight: 600;
	}

	input:not([type='checkbox']) {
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

		&:disabled {
			cursor: not-allowed;
			background: var(--neutral-200);
		}
	}

	.remember {
		display: flex;
		align-items: center;
		gap: 8px;
		color: var(--umber-600);
		font-size: 0.8rem;
		margin: 0 0 22px;

		input {
			height: 18px;
			width: 18px;
			accent-color: var(--teal-700);
			cursor: pointer;
		}
	}

	button {
		display: flex;
		height: 40px;
		align-items: center;
		justify-content: space-between;
		margin-top: 4px;
		padding: 0 14px;
		border: 0;
		background: var(--teal-700);
		color: var(--neutral-50);
		font-family: var(--sans-font);
		font-size: 0.8rem;
		font-weight: 600;
		transition: background 0.3s ease;

		span {
			font-size: 1;
		}

		&:hover {
			background: var(--teal-900);
		}

		&:disabled {
			cursor: not-allowed;
			opacity: 0.5;
		}
	}

	@media (max-width: 720px) {
		.login-panel {
			padding: 32px 20px;
		}
	}
</style>
