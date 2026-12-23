declare global {
	namespace App {
		type MemberRole = 'member' | 'head';

		interface Member {
			id: string;
			firstName: string;
			middleName: string;
			lastName: string;

			birthdate: Date;

			email: string;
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
