import Image from "next/image";
import type {User} from "next-auth";
import signOutUser from "@/lib/signOutUser";

export default function UserProfile({user}: {user: User}) {
    return (
        <form action={signOutUser} className="flex flex-col items-center gap-4">
            <h2 className="text-2xl font-bold">Your GitHub Profile</h2>
            {user.image ? (
                <Image src={user.image} alt={`${user.name}'s profile picture`} width={120} height={120} className="rounded-full max-w-full"/>
            ) : null}
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email ? user.email : "No public email"}</p>
            <button type="submit" className="p-2 rounded bg-slate-800 text-white">
                Sign out
            </button>
        </form>
    );
}
