import { Pool } from 'pg';
import { DATABASE_URL } from '$app/env/private';

export const db = new Pool({
	connectionString: DATABASE_URL
});
