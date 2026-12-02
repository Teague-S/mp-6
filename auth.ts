import NextAuth from "next-auth";
import GitHub from "@auth/core/providers/github";

export const {handlers, auth, signIn, signOut} = NextAuth({
    providers: [
        // read-only access for user's GitHub profile
        GitHub({authorization: {params: {scope: "read:user"}}}),
    ],
    // if sign-in is cancelled or fails, redirect to home page 
    pages: {
        signIn: "/",
        error: "/",
    },
});
