import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URI!);
await client.connect();
const db = client.db();

export const auth = betterAuth({
    database: mongodbAdapter(db, {
        client
    }),
    emailAndPassword: {
        enabled: true,
        sendResetPasswordEmail: false, 
    },
    session: {
        cookie: {
            name: "better-auth.session",
            secure: process.env.NODE_ENV === "production",
            httpOnly: true, // 
            sameSite: "lax", 
            path: "/", 
            maxAge: 60 * 60 * 24 * 7, 
        },
        cookieCache: {
            enabled: true,
            maxAge: 60 * 5, // 5 min    
        }
    },
    plugins: [
        nextCookies()
    ],
});