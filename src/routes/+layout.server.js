/** @type {import('./$types').LayoutServerLoad} */
export function load({ locals }) {
	return {
		member: locals.member
	};
}
