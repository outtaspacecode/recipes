import { redirect } from '@sveltejs/kit';
import { invalidateSession } from '#lib/server/auth/sessions.js';

/** @type {import('./$types').RequestHandler} */
export async function POST({ cookies }) {
	const token = cookies.get('session');

	if (token) {
		await invalidateSession(token);
	}

	cookies.delete('session', {
		path: '/'
	});

	redirect(303, '/login');
}
