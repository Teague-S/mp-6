"use server";
import {signIn} from "@/auth";

export default async function signInWithGitHub() {
    await signIn("github");
}
