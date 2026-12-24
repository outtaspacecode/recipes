<script>
	import LoginForm from '#lib/components/login/LoginForm.svelte';
	let { form, data } = $props();
</script>

<svelte:head>
	<title>Sign in — Beebe Family Recipes</title>
	<meta name="description" content="Sign in to your private family recipe account." />
</svelte:head>

<div class="login-page">
	<section class="login-card">
		<div class="welcome-panel">
			<div class="brand">
				<span class="brand-mark" aria-hidden="true">B</span>
				<span>
					<strong>Beebe Family</strong>
					<small>Recipes</small>
				</span>
			</div>

			<div class="message">
				<p class="eyebrow"><span></span> A private family space</p>
				<h1>Come on in.<br />You're <em>home.</em></h1>
				<p>All the little things we keep close.</p>
			</div>

			<p class="footer"></p>
		</div>

		<LoginForm {form} redirectTo={data.redirectTo} dbUp={data.dbUp} />
	</section>
</div>

<style>
	:global(body) {
		background: var(--neutral-100);
	}

	.login-page {
		display: grid;
		min-height: 100vh;
		place-items: center;
		padding: 28px;
	}

	.login-card {
		display: grid;
		width: min(100%, 925px);
		min-height: 550px;
		grid-template-columns: 0.9fr 1.1fr;
		border: 1px solid var(--neutral-200);
		background: var(--neutral-50);
	}

	.welcome-panel {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 35px;
		background: var(--teal-800);
		color: var(--neutral-50);
	}

	.eyebrow {
		color: var(--teal-100);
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

	h1 {
		margin-top: 1.2rem;
		font-size: clamp(2.7rem, 5vw, 4.25rem);
		font-weight: 400;
		letter-spacing: -1px;
		line-height: 1.08;
	}

	em {
		color: var(--amber-200);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;

		& > span:last-child {
			display: flex;
			flex-direction: column;
			gap: 3px;
		}

		strong {
			font-size: 0.9rem;
			font-weight: 400;
		}

		small {
			color: var(--teal-200);
			font-family: var(--sans-font);
			font-size: 0.7rem;
			letter-spacing: 0.75px;
			text-transform: uppercase;
		}
	}

	.brand-mark {
		display: grid;
		width: 34px;
		height: 34px;
		place-items: center;
		border: 1px solid var(--teal-500);
		border-radius: 50%;
		color: var(--amber-200);
		font-family: var(--script-font);
		font-size: 1.4rem;
		font-weight: 600;
	}

	.message {
		max-width: 336px;
		margin: 56px 0;

		& > p:last-child {
			max-width: 260px;
			margin-top: 15px;
			color: var(--teal-100);
			font-size: 0.9rem;
			line-height: 1.75;
		}
	}

	@media (max-width: 720px) {
		.login-page {
			padding: 14px;
		}

		.login-card {
			max-width: 450rem;
			grid-template-columns: 1fr;
		}

		.welcome-panel {
			min-height: 238px;
			padding: 21px;
		}

		.message {
			margin: 28px 0 14px;

			h1 {
				font-size: 2.6rem;
			}

			& > p:last-child {
				margin-top: 8px;
			}
		}
	}
</style>
