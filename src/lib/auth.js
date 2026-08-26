import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.MONGO_URI);
const db = client.db('mediQueueDB');
const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

const socialProviders = googleClientId && googleClientSecret
    ? {
        google: {
            clientId: googleClientId,
            clientSecret: googleClientSecret,
            prompt: "select_account",
        },
    }
    : {};

export const auth = betterAuth({
    baseURL: process.env.BETTER_AUTH_URL,
    trustedOrigins: process.env.BETTER_AUTH_URL
        ? [process.env.BETTER_AUTH_URL]
        : [],
    database: mongodbAdapter(db, {
        client
    }),
    emailAndPassword: {
        enabled: true,
        autoSignIn: false
    },
    socialProviders,
    session: {
        cookieCache: {
            enabled: true,
            strategy: 'jwt',
            maxAge: 30 * 24 * 60 * 60
        }
    },
    plugins: [
        jwt()
    ]
});
