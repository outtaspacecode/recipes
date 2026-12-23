import { redirect } from '@sveltejs/kit';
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

	const isLoginPage = event.url.pathname === '/login';

	if (event.route.id && !event.locals.member && !isLoginPage) {
		if (event.url.pathname === '/') return redirect(303, '/login');

		const destination = `${event.url.pathname}${event.url.search}`;
		redirect(303, `/login?redirectTo=${encodeURIComponent(destination)}`);
	}

	if (isLoginPage && event.locals.member) {
		redirect(303, '/');
	}

	return resolve(event);
}
