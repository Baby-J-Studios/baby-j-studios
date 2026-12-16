import { execFileSync } from 'node:child_process';
import { createClient } from '@supabase/supabase-js';

const email = 'admin@babyjstudios.test';
const password = process.env.SUPABASE_SEED_ADMIN_PASSWORD;

if (!password || password.length < 6) {
	throw new Error('Set SUPABASE_SEED_ADMIN_PASSWORD in .env.local to a local-only password of at least 6 characters.');
}

const status = execFileSync('supabase', ['status', '--output', 'env'], {
	encoding: 'utf8',
});

const statusValues = Object.fromEntries(
	status.split(/\r?\n/).flatMap((line) => {
		const match = /^([A-Z][A-Z0-9_]*)=(.*)$/.exec(line.trim());

		if (!match) {
			return [];
		}

		const [, key, rawValue] = match;
		const value = rawValue.startsWith('"')
			? JSON.parse(rawValue)
			: rawValue.startsWith("'")
				? rawValue.slice(1, -1)
				: rawValue;

		return [[key, value]];
	}),
);

const apiUrl = statusValues.API_URL;
const secretKey = statusValues.SECRET_KEY ?? statusValues.SERVICE_ROLE_KEY;

if (!apiUrl || !secretKey) {
	throw new Error('Could not read the local Supabase API URL and secret key. Check `pnpm db:status`.');
}

const localApi = new URL(apiUrl);
const localHosts = new Set(['127.0.0.1', 'localhost', '[::1]']);

if (localApi.protocol !== 'http:' || localApi.port !== '54321' || !localHosts.has(localApi.hostname)) {
	throw new Error(`Refusing to seed a non-local Supabase API: ${localApi.origin}`);
}

const supabase = createClient(apiUrl, secretKey, {
	auth: {
		autoRefreshToken: false,
		persistSession: false,
	},
});

const metadata = {
	first_name: 'Development',
	last_name: 'Administrator',
};

const { data: userData, error: listError } = await supabase.auth.admin.listUsers({
	page: 1,
	perPage: 1000,
});

if (listError) {
	throw listError;
}

let user = userData.users.find((candidate) => candidate.email?.toLowerCase() === email);

if (user) {
	const { data, error } = await supabase.auth.admin.updateUserById(user.id, {
		email_confirm: true,
		password,
		user_metadata: metadata,
	});

	if (error) {
		throw error;
	}

	user = data.user;
} else {
	const { data, error } = await supabase.auth.admin.createUser({
		email,
		email_confirm: true,
		password,
		user_metadata: metadata,
	});

	if (error) {
		throw error;
	}

	user = data.user;
}

const { error: profileError } = await supabase
	.from('profiles')
	.upsert(
		{
			id: user.id,
			first_name: metadata.first_name,
			last_name: metadata.last_name,
			role: 'admin',
		},
		{ onConflict: 'id' },
	);

if (profileError) {
	throw profileError;
}

console.log(`Seeded local administrator ${email} with profile ${user.id}.`);
