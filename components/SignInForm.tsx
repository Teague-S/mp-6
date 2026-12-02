import signInWithGitHub from "@/lib/signInWithGitHub";

export default function SignInForm({error}: {error?: string}) {
    return (
        <form action={signInWithGitHub} className="flex flex-col items-center gap-4">
            <h2 className="text-2xl font-bold">Welcome</h2>
            <p>You are not signed in.</p>
            {error ? <p className="text-red-800">Sign in was cancelled or failed, please try again.</p> : null}
            <button type="submit" className="p-2 rounded bg-slate-800 text-white">
                Sign in with GitHub
            </button>
        </form>
    );
}
