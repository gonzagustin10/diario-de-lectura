import type { ReactNode } from "react";
import { Stamp } from "@/components/stamp";
import { todayISO } from "@/lib/dates";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-dvh md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <section className="on-rail flex flex-col justify-between gap-10 bg-rail px-6 py-8 text-white md:px-12 md:py-14">
        <p className="font-stamp text-3xl font-bold uppercase leading-[0.95] tracking-wide md:text-5xl">
          Diario
          <br />
          de lectura
        </p>
        <div className="hidden flex-col gap-6 md:flex">
          <Stamp date={todayISO()} size={1.4} className="self-start !text-white" />
          <p className="max-w-[30ch] text-lg text-rail-soft">
            Cada día que leés queda estampado: lo que leíste y lo que te quedó.
          </p>
        </div>
      </section>
      <main className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
