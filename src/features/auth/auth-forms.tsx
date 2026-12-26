"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Button, Field, Notice, inputClass } from "@/components/ui";
import { signInWithMagicLink, signInWithPassword, signUp } from "./actions";
import type { AuthState } from "./schema";

const initial: AuthState = {};

function PasswordLogin() {
  const [state, action, pending] = useActionState(signInWithPassword, initial);
  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      <Field label="Email" htmlFor="login-email">
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          defaultValue={state.email}
          className={inputClass}
        />
      </Field>
      <Field label="Contraseña" htmlFor="login-password">
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClass}
        />
      </Field>
      {state.error ? <Notice>{state.error}</Notice> : null}
      <Button type="submit" disabled={pending}>
        {pending ? "Entrando…" : "Entrar"}
      </Button>
    </form>
  );
}

function MagicLink() {
  const [state, action, pending] = useActionState(signInWithMagicLink, initial);
  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      <Field
        label="Email"
        htmlFor="magic-email"
        hint="Te mandamos un enlace de un solo uso. No necesitás contraseña."
      >
        <input
          id="magic-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          defaultValue={state.email}
          className={inputClass}
        />
      </Field>
      {state.error ? <Notice>{state.error}</Notice> : null}
      {state.message ? <Notice tone="ok">{state.message}</Notice> : null}
      <Button type="submit" disabled={pending}>
        {pending ? "Enviando…" : "Enviarme el enlace"}
      </Button>
    </form>
  );
}

export function LoginForms({ linkError }: { linkError: boolean }) {
  const [mode, setMode] = useState<"password" | "link">("password");
  return (
    <div className="flex flex-col gap-5">
      {linkError ? <Notice>El enlace venció o ya se usó. Pedí uno nuevo o entrá con tu contraseña.</Notice> : null}
      <div role="tablist" aria-label="Cómo querés entrar" className="grid grid-cols-2 gap-1 rounded-[6px] bg-sunk p-1">
        {(
          [
            ["password", "Con contraseña"],
            ["link", "Con enlace al email"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={mode === value}
            onClick={() => setMode(value)}
            className={`min-h-10 rounded-[5px] px-2 text-sm font-semibold transition-colors duration-150 ${
              mode === value ? "bg-surface text-ink shadow-slip" : "text-ink-soft hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {mode === "password" ? <PasswordLogin /> : <MagicLink />}
      <p className="text-center text-sm text-ink-soft">
        ¿Todavía no tenés cuenta?{" "}
        <Link href="/registro" className="font-semibold text-action underline underline-offset-4 hover:text-action-hover">
          Crear cuenta
        </Link>
      </p>
    </div>
  );
}

export function SignUpForm() {
  const [state, action, pending] = useActionState(signUp, initial);
  return (
    <div className="flex flex-col gap-5">
      <form action={action} className="flex flex-col gap-4" noValidate>
        <Field label="Email" htmlFor="signup-email">
          <input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            defaultValue={state.email}
            className={inputClass}
          />
        </Field>
        <Field label="Contraseña" htmlFor="signup-password" hint="Mínimo 8 caracteres.">
          <input
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            className={inputClass}
          />
        </Field>
        {state.error ? <Notice>{state.error}</Notice> : null}
        {state.message ? <Notice tone="ok">{state.message}</Notice> : null}
        <Button type="submit" disabled={pending}>
          {pending ? "Creando cuenta…" : "Crear cuenta"}
        </Button>
      </form>
      <p className="text-center text-sm text-ink-soft">
        ¿Ya tenés cuenta?{" "}
        <Link href="/login" className="font-semibold text-action underline underline-offset-4 hover:text-action-hover">
          Iniciar sesión
        </Link>
      </p>
    </div>
  );
}
