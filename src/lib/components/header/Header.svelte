<script>
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	import HeaderSection from '#lib/components/header/HeaderSection.svelte';
	import MenuLink from '#lib/components/header/menu/MenuLink.svelte';
	import SiteMenu from '#lib/components/header/menu/SiteMenu.svelte';
	import MenuList from './menu/MenuList.svelte';
</script>

<header>
	<a class="brand" href={resolve('/#home')} aria-label="Beebe Family Recipes home">
		<span class="brand-mark" aria-hidden="true">B</span>
		<span class="brand-text">
			<strong>Beebe Family</strong>
			<small>Recipes</small>
		</span>
	</a>

	<HeaderSection label="Your kitchen">
		<SiteMenu>
			<MenuLink href={resolve('/')} icon="⌂" label="Home" active={page.url.pathname === '/'} />
			<MenuLink
				href={resolve('/')}
				icon="▤"
				label="Recipe box"
				active={page.url.pathname === '/recipe'}
			/>
			<MenuLink
				href={resolve('/')}
				icon="◷"
				label="This week"
				active={page.url.pathname === '/week'}
			/>
		</SiteMenu>
	</HeaderSection>
	{#if page.data.member.isAdmin}
		<HeaderSection label="Admin">
			<MenuList>
				<MenuLink
					href={resolve('/admin/members')}
					icon="@"
					label="Members"
					active={page.url.pathname === '/admin/members'}
				/>
			</MenuList>
		</HeaderSection>
	{/if}
</header>

<style>
	header {
		position: sticky;
		top: 0;
		display: flex;
		height: 100vh;
		flex-direction: column;
		padding: 28px 17px 18px;
		background: var(--teal-900);
		color: var(--neutral-50);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 0 5px 38px;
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

	.brand-text {
		display: flex;
		flex-direction: column;
		gap: 3px;

		strong {
			font-weight: 400;
			font-size: 0.9rem;
			letter-spacing: 0.5px;
		}

		small {
			color: var(--teal-200);
			font-family: var(--sans-font);
			font-size: 0.6rem;
			letter-spacing: 1px;
			text-transform: uppercase;
		}
	}

	@media (max-width: 1050px) {
		header {
			padding-inline: 8px;
		}
	}

	@media (max-width: 760px) {
		header {
			position: static;
			height: auto;
			padding: 28px 5% 0;
		}

		.brand {
			padding: 0 0 11px;
		}

		.brand-mark {
			width: 30px;
			height: 30px;
			font-size: 1.25rem;
		}
	}
</style>
