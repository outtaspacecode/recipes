import argon2 from 'argon2';

/** @type {import('argon2').HashOptions} */
const options = {
	type: argon2.argon2id,
	memoryCost: 19456,
	timeCost: 2,
	parallelism: 1
};

/**
 * Hashes a password using Argon2id.
 *
 * @param {string} password
 * @returns {Promise<string>}
 */
export async function hashPassword(password) {
	return await argon2.hash(password, options);
}

/**
 * Verifies a password against an existing Argon2 hash.
 *
 * @param {string} hash
 * @param {string} password
 * @returns {Promise<boolean>}
 */
export async function verifyPassword(hash, password) {
	return await argon2.verify(hash, password);
}
