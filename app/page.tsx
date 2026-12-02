import {auth} from "@/auth";
import SignInForm from "@/components/SignInForm";
import UserProfile from "@/components/UserProfile";

export default async function Home({searchParams}: {searchParams: Promise<{error?: string}>}) {
    const session = await auth();
    const {error} = await searchParams;

    return (
        <section className="max-w-md mx-auto p-4 rounded-xl bg-white text-center">
            {session?.user ? <UserProfile user={session.user}/> : <SignInForm error={error}/>}
        </section>
    );
}
