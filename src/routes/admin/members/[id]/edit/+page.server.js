import { getAllHouseholds, getMemberById } from '#lib/server/auth/members.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ params }) {
	const memberData = await getMemberById(params.id);
	const households = await getAllHouseholds();

	return {
		memberData,
		households
	};
}
