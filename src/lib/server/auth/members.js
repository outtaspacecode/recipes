import { db } from '#lib/server/db.js';
import { hashPassword } from '#lib/server/auth/password.js';

/** @typedef {App.Member & { password_hash: string }} AuthMember */

/**
 * Creates a new member account.
 *
 * @param {Object} data
 * @param {string} data.familyId
 * @param {string} data.firstName
 * @param {string} data.middleName
 * @param {string} data.birthdate
 * @param {string} data.email
 * @param {string} data.password
 * @param {string} data.role
 * @param {boolean} data.isAdmin
 * @returns {Promise<App.Member>}
 */
export async function createMember({
	familyId,
	firstName,
	middleName,
	birthdate,
	email,
	password,
	role = 'user',
	isAdmin = false
}) {
	const passwordHash = await hashPassword(password);

	const result = await db.query(
		`WITH new_member AS (
      INSERT INTO members (
        family_id,
        first_name,
        middle_name,
        birthdate,
        email,
        password_hash,
        role,
        is_admin
      ) VALUES (
        $1, $2, $3,
        $4, $5, $6,
        $7, $8
      ) RETURNING *
    ) SELECT
      m.id,
      m.first_name AS "firstName",
      m.middle_name AS "middleName",
      f.surname AS "lastName",
      m.birthdate,
      m.email,
      m.role,
      m.is_admin AS "isAdmin",
      m.created_at AS "createdAt",
      m.updated_at AS "updatedAt"
    FROM new_member m
    JOIN families f ON m.family_id = f.id`,
		[familyId, firstName, middleName, birthdate, email, passwordHash, role, isAdmin]
	);

	return result.rows[0];
}

/**
 * Retrieves a member by email.
 *
 * @param {string} email
 * @returns {Promise<App.Member | null>}
 */
export async function getMemberByEmail(email) {
	const result = await db.query(
		`SELECT
      m.id,
      m.first_name AS "firstName",
      m.middle_name AS "middleName",
      f.surname AS "lastName",
      m.birthdate,
      m.email,
      m.role,
      m.is_admin AS "isAdmin",
      m.created_at AS "createdAt",
      m.updated_at AS "updatedAt"
    FROM members m
    JOIN families f ON m.family_id = f.id
    WHERE LOWER(email) = LOWER($1)`,
		[email.trim()]
	);

	return result.rows[0] ?? null;
}

/**
 * Retireves a member by ID.
 *
 * @param {string} id
 * @returns {Promise<App.Member | null>}
 */
export async function getMemberById(id) {
	const result = await db.query(
		`SELECT
      m.id,
      m.first_name AS "firstName",
      m.middle_name AS "middleName",
      f.surname AS "lastName",
      m.birthdate,
      m.email,
      m.role,
      m.is_admin AS "isAdmin",
      m.created_at AS "createdAt",
      m.updated_at AS "updatedAt"
    FROM members m
    JOIN families f ON m.family_id = f.id
    WHERE m.id = $1`,
		[id]
	);

	return result.rows[0] ?? null;
}

/**
 * Retrieves a member's authentication data.
 * IMPORTANT! Should only be used by server-side authentication logic.
 *
 * @param {string} email
 * @returns {Promise<AuthMember | null>}
 */
export async function getMemberByEmailForAuth(email) {
	const result = await db.query(
		`SELECT
      m.id,
      m.first_name AS "firstName",
      m.middle_name AS "middleName",
      f.surname AS "lastName",
      m.birthdate,
      m.email,
      m.role,
      m.password_hash,
      m.is_admin AS "isAdmin",
      m.created_at AS "createdAt",
      m.updated_at AS "updatedAt"
    FROM members m
    JOIN families f ON m.family_id = f.id
    WHERE LOWER(email) = LOWER($1)`,
		[email.trim()]
	);

	return result.rows[0] ?? null;
}

/**
 * Checks if an email exists in the database.
 *
 * @param {string} email
 * @returns {Promise<boolean>}
 */
export async function emailExists(email) {
	const result = await db.query(
		`SELECT id
    FROM members
    WHERE LOWER(email) = LOWER($1)
    LIMIT 1`,
		[email.trim()]
	);

	if (!result.rowCount) return false;
	return result.rowCount > 0;
}

/**
 * Gets all members grouped into families.
 *
 * @returns {Promise<App.Member[][]>}
 */
export async function getAllMembers() {
	const result = await db.query(
		`SELECT json_agg(
      json_build_object(
        'id', m.id,
        'firstName', m.first_name,
        'middleName', m.middle_name,
        'lastName', f.surname,
        'birthdate', m.birthdate,
        'email', m.email,
        'role', m.role,
        'isAdmin', m.is_admin,
        'createdAt', m.created_at,
        'updatedAt', m.updated_at
      )
      ORDER BY m.id
    ) AS family_members
    FROM members m
    JOIN families f ON m.family_id = f.id
    GROUP BY f.id
    ORDER BY f.surname`
	);

	return result.rows.map((row) => row.family_members);
}

/**
 * Gets a list of all households.
 *
 * @returns {Promise<{ id: string, surname: string}[]>}
 */
export async function getAllHouseholds() {
	const result = await db.query(
		`SELECT id, surname
    FROM families;`
	);

	return result.rows;
}
