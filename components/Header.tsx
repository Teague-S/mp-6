import Image from "next/image";

export default function Header() {
    return (
        <header className="bg-slate-800 text-white p-4 text-center">
            <Image src="/lock.svg" alt="" width={48} height={48} className="mx-auto max-w-full"/>
            <h1 className="text-4xl font-bold">GitHub Sign In</h1>
            <p>Sign in with your GitHub account to see your profile</p>
        </header>
    );
}
