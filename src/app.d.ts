declare global {
	namespace App {
		type MemberRole = 'head' | 'member' | 'child';

		interface Member {
			id: string;
			firstName: string;
			nickname: string | null;
			middleName: string | null;
			lastName: string;

			birthdate: Date;

			email: string | null;
			role: MemberRole;

			isAdmin: boolean;

			createdAt: Date;
			updatedAt: Date;
		}

		interface Locals {
			member: Member | null;
		}
	}
}

export {};
