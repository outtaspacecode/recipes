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
		const role = String(formData.get('role') ?? '');

		const email = role === 'child' ? '' : String(formData.get('email') ?? '').trim();
		const password = role === 'child' ? '' : String(formData.get('password') ?? '').trim();
		const isAdmin =
			formData.get('make-admin') === 'on' && role === 'child'
				? false
				: String(formData.get('confirm-admin') ?? '') === 'make-admin';

		console.log(
			firstName,
			nickname,
			middleName,
			householdId,
			birthdate,
			role,
			email,
			password,
			isAdmin
		);

		if (!firstName || !householdId || !birthdate || !role) {
			return fail(400, {
				error: 'Required fields are missing.',
				firstName,
				nickname,
				middleName,
				householdId,
				birthdate,
				email,
				password,
				role
			});
		}

		if (!['member', 'admin', 'child'].includes(role)) {
			return fail(400, {
				error: 'Role not valid.',
				firstName,
				nickname,
				middleName,
				householdId,
				birthdate,
				email,
				password,
				role
			});
		}

		const adjustedValues = {
			nickname: nickname ?? null,
			middleName: middleName ?? null,
			email: email ?? null,
			password: password ?? null
		};

		// await createMember({
		// 	householdId,
		// 	firstName,
		// 	birthdate,
		// 	role,
		// 	isAdmin,
		// 	...adjustedValues
		// });

		redirect(303, '/admin/members');
	}
};
