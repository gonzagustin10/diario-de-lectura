"use client";

import { Button } from "@/components/ui";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-start justify-center gap-4 px-6">
      <h1 className="text-3xl font-bold tracking-tight">Algo salió mal</h1>
      <p className="text-ink-soft">
        No pudimos cargar esta pantalla. Tus notas están a salvo. Probá de nuevo en un momento.
      </p>
      <Button onClick={reset}>Reintentar</Button>
    </main>
  );
}
