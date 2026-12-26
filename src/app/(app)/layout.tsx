import { requireUser } from "@/lib/auth";
import { signOut } from "@/features/auth/actions";
import { LogoutIcon } from "@/components/icons";
import { BottomNav, RailNav } from "@/components/nav-links";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const user = await requireUser();

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[15rem_1fr]">
      <aside className="on-rail sticky top-0 hidden h-dvh flex-col justify-between bg-rail px-4 py-6 text-white md:flex">
        <div className="flex flex-col gap-8">
          <div className="px-3">
            <p className="font-stamp text-[1.6rem] font-bold uppercase leading-[0.95] tracking-wide">
              Diario
              <br />
              de lectura
            </p>
          </div>
          <RailNav />
        </div>
        <div className="flex flex-col gap-2 border-t border-rail-line pt-4">
          <p className="truncate px-3 text-sm text-rail-soft" title={user.email}>
            {user.email}
          </p>
          <form action={signOut}>
            <button
              type="submit"
              className="flex min-h-11 w-full items-center gap-3 rounded-[6px] px-3 text-[0.95rem] font-semibold text-rail-soft transition-colors duration-150 hover:bg-rail-line hover:text-white"
            >
              <LogoutIcon />
              Salir
            </button>
          </form>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="on-rail flex items-center justify-between bg-rail px-4 py-2.5 text-white md:hidden">
          <p className="font-stamp text-xl font-bold uppercase tracking-wide">Diario de lectura</p>
          <form action={signOut}>
            <button
              type="submit"
              aria-label="Salir"
              className="flex size-11 items-center justify-center rounded-[6px] text-rail-soft hover:bg-rail-line hover:text-white"
            >
              <LogoutIcon />
            </button>
          </form>
        </div>
        <main className="mx-auto w-full max-w-3xl px-4 pb-28 pt-6 sm:px-6 md:pb-16 md:pt-10">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
}
