import { validateSession } from '#lib/server/auth/sessions.js';

/** @type {import('@sveltejs/kit/hooks').Handle} */
export async function handle({ event, resolve }) {
	event.locals.member = null;

	const token = event.cookies.get('session');

	if (token) {
		const session = await validateSession(token);

		if (session) {
			event.locals.member = session.member;
		} else {
			event.cookies.delete('session', { path: '/' });
		}
	}

	return resolve(event);
}
