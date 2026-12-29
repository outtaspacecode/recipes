import { requireAdmin } from '#lib/server/auth/authorization.js';
import { createMember, emailExists, getAllHouseholds } from '#lib/server/auth/members.js';
import { fail, redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ locals }) {
	requireAdmin(locals);
	return {
		households: await getAllHouseholds()
	};
}

/** @type {import('./$types').Actions} */
export const actions = {
	default: async ({ request, locals }) => {
		requireAdmin(locals);

		const formData = await request.formData();
		const text = (/** @type {string} */ key) => String(formData.get(key) ?? '').trim();

		const firstName = text('first-name');
		const nickname = text('nickname');
		const middleName = text('middle-name');
		const householdId = text('household');
		const birthdate = text('birthdate');
		const role = text('role');

		const isChild = role === 'child';
		const email = isChild ? '' : text('email').toLowerCase();
		const password = isChild ? '' : String(formData.get('password') ?? '');
		const isAdmin =
			!isChild &&
			formData.get('make-admin') === 'on' &&
			formData.get('confirm-admin') === 'make-admin';

		const values = {
			firstName,
			nickname,
			middleName,
			householdId,
			birthdate,
			email,
			password,
			role
		};
		const invalid = (/** @type {string} */ error) => fail(400, { error, ...values });

		if (!firstName || !householdId || !birthdate || !role) {
			return invalid('Required fields are missing.');
		}

		if (!['member', 'head', 'child'].includes(role)) {
			return invalid('Role not valid.');
		}

		if (!isValidBirthdate(birthdate)) {
			return invalid('Birthdate is not valid.');
		}

		const households = await getAllHouseholds();
		if (!households.some((h) => String(h.id) === householdId)) {
			return invalid('Household not found.');
		}

		if (Boolean(email) !== Boolean(password)) {
			return invalid('Provide both email and password, or neither.');
		}

		if (!isChild && !email) {
			return invalid('Non-child accounts must have email and password.');
		}

		if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			return invalid('Email is not in correct format.');
		}

		if (email && (await emailExists(email))) {
			return invalid('Email already registered.');
		}

		if (password && (password.length < 8 || password.length > 128)) {
			return invalid('Password must be between 8 and 128 characters.');
		}

		await createMember({
			householdId,
			firstName,
			nickname: nickname || null,
			middleName: middleName || null,
			birthdate,
			email: email || null,
			password: password || null,
			role,
			isAdmin
		});

		redirect(303, '/admin/members');
	}
};

/** @param {string} value */
function isValidBirthdate(value) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

	const date = new Date(`${value}T00:00:00Z`);
	return (
		!Number.isNaN(date.getTime()) && date.toISOString().startsWith(value) && date <= new Date()
	);
}
