import type {Metadata} from "next";
import React from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
    title: "MP-6 | CS-303",
    description: "Sign in with GitHub to see your profile",
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
    return (
        <html lang="en">
            <body className="flex flex-col min-h-screen bg-slate-100">
                <Header/>
                <main className="grow p-4">
                    {children}
                </main>
                <Footer/>
            </body>
        </html>
    );
}
