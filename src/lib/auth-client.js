import { createAuthClient } from 'better-auth/react';
import { jwtClient } from 'better-auth/client/plugins';

// No address is needed: the login API lives on the same site.
export const authClient = createAuthClient({ plugins: [jwtClient()] });
