import { redirect } from '@sveltejs/kit';

/**
 * Requires the visitor to be a site admin.
 * Redirects to the home page otherwise.
 *
 * @param {App.Locals} locals
 * @returns {App.Member}
 */
export function requireAdmin(locals) {
	if (!locals.member || !locals.member.isAdmin) {
		redirect(303, '/');
	}

	return locals.member;
}
