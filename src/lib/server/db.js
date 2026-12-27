import { Pool } from 'pg';
import { DATABASE_URL } from '$app/env/private';

export const db = new Pool({
	connectionString: DATABASE_URL,
	connectionTimeoutMillis: 3000,
	query_timeout: 3000
});

/**
 * Checks if the database is reachable.
 *
 * @returns {Promise<boolean>}
 */
export async function dbUp() {
	try {
		const result = await db.query('SELECT to_regclass(\'public.members\') IS NOT NULL as "exists"');
		return result.rows[0].exists;
	} catch (err) {
		console.error('DB health check failed', err);
		return false;
	}
}
