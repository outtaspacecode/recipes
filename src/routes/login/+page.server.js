import { verifyPassword } from '#lib/server/auth/password.js';
import { createSession } from '#lib/server/auth/sessions.js';
import { getMemberByEmailForAuth } from '#lib/server/auth/members.js';
import { fail, redirect } from '@sveltejs/kit';
import { dbUp } from '#lib/server/db.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ url }) {
	return { redirectTo: getSafeRedirectTo(url.searchParams.get('redirectTo')), dbUp: await dbUp() };
}

/** @type {import('./$types').Actions} */
export const actions = {
	default: async ({ request, cookies }) => {
		const formData = await request.formData();

		const email = String(formData.get('email') ?? '')
			.trim()
			.toLowerCase();
		const password = String(formData.get('password') ?? '');
		const redirectTo = getSafeRedirectTo(String(formData.get('redirectTo') ?? ''));

		if (!email || !password) {
			return fail(400, {
				error: 'All fields are required.',
				email,
				redirectTo
			});
		}

		const member = await getMemberByEmailForAuth(email);

		if (!member || !(await verifyPassword(member.password_hash, password))) {
			return fail(409, {
				error: 'Invalid email or password.',
				email,
				redirectTo
			});
		}

		const session = await createSession(member.id);

		const remember = formData.get('remember') === 'on';

		cookies.set('session', session.token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
			sameSite: 'lax',
			path: '/',
			...(remember ? { expires: session.expiresAt } : {})
		});

		redirect(303, redirectTo);
	}
};

/**
 * Determines if the redirect destination is valid.
 *
 * @param {string | null} destination
 * @returns {string}
 */
function getSafeRedirectTo(destination) {
	if (
		destination?.startsWith('/') &&
		!destination.startsWith('//') &&
		!destination.startsWith('/login')
	) {
		return destination;
	}

	return '/';
}
