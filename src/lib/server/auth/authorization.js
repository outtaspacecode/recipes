import { error } from '@sveltejs/kit';

/**
 * Requires the visitor to be a site admin.
 * Throws a forbidden error.
 *
 * @param {App.Locals} locals
 * @returns {App.Member}
 */
export function requireAdmin(locals) {
	if (!locals.member || !locals.member.isAdmin) {
		error(403, 'Forbidden');
	}

	return locals.member;
}
