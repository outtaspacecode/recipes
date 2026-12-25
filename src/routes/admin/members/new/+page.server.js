import { createMember, getAllHouseholds } from '#lib/server/auth/members.js';
import { fail, redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
	return {
		households: await getAllHouseholds()
	};
}

/** @type {import('./$types').Actions} */
export const actions = {
	default: async ({ request }) => {
		const formData = await request.formData();

		const firstName = String(formData.get('first-name') ?? '').trim();
		const nickname = String(formData.get('nickname') ?? '').trim();
		const middleName = String(formData.get('middle-name') ?? '').trim();
		const householdId = String(formData.get('household') ?? '');
		const birthdate = String(formData.get('birthdate') ?? '');
		const email = String(formData.get('email') ?? '').trim();
		const password = String(formData.get('password') ?? '').trim();
		const role = formData.get('member-head') === 'on' ? 'head' : 'member';
		const isAdmin = String(formData.get('make-admin')) === 'make-admin';

		if (!firstName || !householdId || !birthdate || !email || !password) {
			return fail(400, {
				error: 'Some required fields are missing.',
				firstName,
				nickname,
				middleName,
				householdId,
				birthdate,
				email,
				password
			});
		}

		await createMember({
			householdId,
			firstName,
			birthdate,
			email,
			password,
			role,
			isAdmin,
			...{ nickname: nickname ?? null, middleName: middleName ?? null }
		});

		redirect(303, '/admin/members');
	}
};
