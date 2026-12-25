import { db } from '#lib/server/db.js';
import { createHash, randomBytes } from 'node:crypto';

const SESSION_DURATION = 1000 * 60 * 60 * 24 * 28;

/**
 * @typedef {Object} Session
 * @property {string} token
 * @property {Date} expiresAt
 */

/**
 * Hashes a session token using SHA-256.
 *
 * @param {string} token
 * @returns {string}
 */
function hashToken(token) {
	return createHash('sha256').update(token).digest('hex');
}

/**
 * Creates a new session for a user.
 *
 * Returns the raw token only once. It should be sent to the browser using a
 * secure, HTTP-only cookie.
 *
 * @param {string} memberId
 * @returns {Promise<Session>}
 */
export async function createSession(memberId) {
	const token = randomBytes(32).toString('base64url');
	const tokenHash = hashToken(token);
	const expiresAt = new Date(Date.now() + SESSION_DURATION);

	await db.query(
		`INSERT INTO sessions (member_id, token_hash, expires_at)
    VALUES ($1, $2, $3)`,
		[memberId, tokenHash, expiresAt]
	);

	return {
		token,
		expiresAt
	};
}

/**
 * Validates a session token and retrieves its associated member.
 *
 * @param {string} token
 * @returns {Promise<{member: App.Member, expiresAt: Date} | null>}
 */
export async function validateSession(token) {
	// A 32-byte base64url token should be exactly 43 characters.
	if (typeof token !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(token)) {
		return null;
	}

	const tokenHash = hashToken(token);

	const result = await db.query(
		`SELECT
      m.id,
      m.first_name,
			m.nickname,
      m.middle_name,
      h.surname,
      m.birthdate,
      m.email,
      m.role,
      m.is_admin,
      m.created_at,
      m.updated_at,
      s.expires_at
    FROM members m
    JOIN households h ON m.household_id = h.id
    JOIN sessions s ON s.member_id = m.id
    WHERE s.token_hash = $1
    AND s.expires_at > NOW()`,
		[tokenHash]
	);

	if (!result.rowCount) return null;

	const row = result.rows[0];

	return {
		member: {
			id: row.id,
			firstName: row.first_name,
			nickname: row.nickname,
			middleName: row.middle_name,
			lastName: row.surname,
			birthdate: row.birthdate,
			email: row.email,
			role: row.role,
			isAdmin: row.is_admin,
			createdAt: row.created_at,
			updatedAt: row.updated_at
		},
		expiresAt: row.expires_at
	};
}

/**
 * Invalidates a session using a raw token.
 *
 * @param {string} token
 * @returns {Promise<void>}
 */
export async function invalidateSession(token) {
	if (typeof token !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(token)) {
		return;
	}

	const tokenHash = hashToken(token);

	await db.query(
		`DELETE FROM sessions
    WHERE token_hash = $1`,
		[tokenHash]
	);
}
