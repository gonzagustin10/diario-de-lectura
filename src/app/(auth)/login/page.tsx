import type { Metadata } from "next";
import { LoginForms } from "@/features/auth/auth-forms";
import { Slip } from "@/components/ui";

export const metadata: Metadata = { title: "Iniciar sesión" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { error } = await searchParams;
  return (
    <Slip className="flex flex-col gap-6 p-6 sm:p-8">
      <h1 className="text-2xl font-bold tracking-tight">Iniciar sesión</h1>
      <LoginForms linkError={error === "enlace"} />
    </Slip>
  );
}
