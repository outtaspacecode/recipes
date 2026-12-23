import { getAllMembers } from '#lib/server/auth/members.js';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
	return {
		members: await getAllMembers()
	};
}
