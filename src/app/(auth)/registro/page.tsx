import type { Metadata } from "next";
import { SignUpForm } from "@/features/auth/auth-forms";
import { Slip } from "@/components/ui";

export const metadata: Metadata = { title: "Crear cuenta" };

export default function SignUpPage() {
  return (
    <Slip className="flex flex-col gap-6 p-6 sm:p-8">
      <h1 className="text-2xl font-bold tracking-tight">Crear cuenta</h1>
      <SignUpForm />
    </Slip>
  );
}
