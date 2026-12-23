import { createMember } from '#lib/server/auth/members.js';

export async function GET() {
	const member = await createMember({
		familyId: 'cc002b2c-857b-40b0-9cec-de428369a05b',
		firstName: 'Bre',
		middleName: 'Rae',
		birthdate: '1994-03-06',
		email: 'brebeebe@msn.com',
		password: 'password'
	});
	return Response.json(member);
}
