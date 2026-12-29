/** Public address of this website, without a slash at the end. */
export const siteUrl = (process.env.BETTER_AUTH_URL || 'http://localhost:3000').replace(/\/$/, '');
