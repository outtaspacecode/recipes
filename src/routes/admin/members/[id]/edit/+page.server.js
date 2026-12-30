import { getMemberById } from '#lib/server/auth/members.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ params }) {
	const memberData = await getMemberById(params.id);

	return {
		memberData
	};
}
