import { LinkButton } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-start justify-center gap-4 px-6">
      <h1 className="text-3xl font-bold tracking-tight">No encontramos esa página</h1>
      <p className="text-ink-soft">Puede que el libro o la entrada ya no existan, o que el enlace esté mal.</p>
      <LinkButton href="/">Volver a Hoy</LinkButton>
    </main>
  );
}
