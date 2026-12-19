import type { Metadata } from "next";
import { Suspense } from "react";
import { Logo } from "@/components/layout/Logo";
import { SignInForm } from "./SignInForm";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <div className="grid min-h-dvh place-items-center px-4 py-16">
      <div className="w-full max-w-md">
        <Logo tone="light" />
        <h1 className="mt-10 text-[2rem] font-semibold tracking-[-0.04em]">Admin sign in</h1>
        <p className="mt-2 text-soft">For the Terravana team only.</p>
        <div className="mt-8">
          <Suspense>
            <SignInForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
