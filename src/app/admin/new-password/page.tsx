import type { Metadata } from "next";
import { Logo } from "@/components/layout/Logo";
import { NewPasswordForm } from "./NewPasswordForm";

export const metadata: Metadata = { title: "New password" };

export default function NewPasswordPage() {
  return (
    <div className="grid min-h-dvh place-items-center px-4 py-16">
      <div className="w-full max-w-md">
        <Logo tone="light" />
        <h1 className="mt-10 text-[2rem] font-semibold tracking-[-0.04em]">Choose a new password</h1>
        <div className="mt-8">
          <NewPasswordForm />
        </div>
      </div>
    </div>
  );
}
