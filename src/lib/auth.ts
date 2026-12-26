import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/** Usuario verificado contra Supabase Auth (una consulta por request). */
export const getUser = cache(async () => {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  return data.user;
});

/** Para páginas y acciones que exigen sesión. */
export async function requireUser() {
  const user = await getUser();
  if (!user) redirect("/login");
  return user;
}
