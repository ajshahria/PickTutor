import { betterAuth } from 'better-auth';
import { APIError, createAuthMiddleware, getSessionFromCtx } from 'better-auth/api';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { jwt } from 'better-auth/plugins';
import { MongoClient } from 'mongodb';
import { DEMO_EMAILS } from './demo';

const client = new MongoClient(process.env.MONGO_URI);
const { BETTER_AUTH_URL, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = process.env;

export const googleEnabled = Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET);

const ACCOUNT_CHANGES = ['/update-user', '/change-password', '/set-password', '/change-email', '/delete-user'];

/** The demo logins are shared by every visitor, so nobody may change them. */
const protectDemoAccounts = createAuthMiddleware(async (ctx) => {
  if (!ACCOUNT_CHANGES.includes(ctx.path)) return;
  const session = await getSessionFromCtx(ctx);
  if (Object.values(DEMO_EMAILS).includes(session?.user.email)) {
    throw new APIError('FORBIDDEN', { message: 'Shared demo accounts cannot be changed. Create your own account to try this.' });
  }
});

export const auth = betterAuth({
  baseURL: BETTER_AUTH_URL,
  trustedOrigins: BETTER_AUTH_URL ? [BETTER_AUTH_URL] : [],
  database: mongodbAdapter(client.db('mediQueueDB'), { client }),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  socialProviders: googleEnabled
    ? { google: { clientId: GOOGLE_CLIENT_ID, clientSecret: GOOGLE_CLIENT_SECRET, prompt: 'select_account' } }
    : {},
  hooks: { before: protectDemoAccounts },
  user: {
    additionalFields: {
      // `input: false` means nobody can set this while signing up or editing their account.
      role: { type: 'string', required: false, defaultValue: 'user', input: false },
    },
  },
  session: { cookieCache: { enabled: true, strategy: 'jwt', maxAge: 5 * 60 } },
  plugins: [
    // The API only needs to know who is calling. Roles are always checked in the database.
    jwt({ jwt: { definePayload: ({ user }) => ({ name: user.name, image: user.image }) } }),
  ],
});
