import { requireAdmin } from '#lib/server/auth/authorization.js';

/** @type {import('./$types').LayoutServerLoad} */
export function load({ locals }) {
	return {
		member: requireAdmin(locals)
	};
}
