import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { STATUS_LABEL, type BookStatus } from "@/features/books/types";

type Variant = "primary" | "secondary" | "danger" | "quiet";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-[6px] px-4 text-[0.95rem] font-semibold " +
  "transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-55 select-none";

const variants: Record<Variant, string> = {
  primary: "bg-action text-white hover:bg-action-hover active:bg-action-hover",
  secondary: "border border-rule-strong bg-surface text-ink hover:border-action hover:text-action",
  danger: "border border-stamp-red bg-surface text-stamp-red hover:bg-stamp-red-wash",
  quiet: "text-ink-soft hover:bg-sunk hover:text-ink",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button {...props} className={buttonClass(variant, className)} />;
}

export function LinkButton({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} className={buttonClass(variant, className)} />;
}

export const inputClass =
  "w-full min-h-11 rounded-[6px] border border-rule-strong bg-surface px-3 py-2 text-base text-ink " +
  "placeholder:text-ink-soft/70 hover:border-ink-soft focus-visible:border-action";

export function Field({
  label,
  hint,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {hint ? <p className="text-sm text-ink-soft">{hint}</p> : null}
    </div>
  );
}

const statusStyle: Record<BookStatus, string> = {
  por_leer: "bg-sunk text-ink-soft border-rule-strong",
  leyendo: "bg-action-wash text-action-hover border-action/40",
  terminado: "bg-stamp-green-wash text-stamp-green border-stamp-green/40",
};

export function StatusChip({ status }: { status: BookStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusStyle[status]}`}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

export function TagChip({ tag, href }: { tag: string; href?: string }) {
  const cls =
    "inline-flex min-h-6 items-center rounded-full border border-rule-strong bg-sunk px-2.5 text-xs font-medium text-ink-soft";
  return href ? (
    <Link href={href} className={`${cls} hover:border-action hover:text-action`}>
      #{tag}
    </Link>
  ) : (
    <span className={cls}>#{tag}</span>
  );
}

export function Notice({
  tone = "error",
  children,
}: {
  tone?: "error" | "ok" | "info";
  children: ReactNode;
}) {
  const style =
    tone === "error"
      ? "border-stamp-red/50 bg-stamp-red-wash text-stamp-red"
      : tone === "ok"
        ? "border-stamp-green/50 bg-stamp-green-wash text-stamp-green"
        : "border-rule-strong bg-sunk text-ink-soft";
  return (
    <p role={tone === "error" ? "alert" : "status"} className={`rounded-[6px] border px-3 py-2 text-sm font-medium ${style}`}>
      {children}
    </p>
  );
}

export function Slip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[6px] border border-rule bg-surface shadow-slip ${className}`}>{children}</div>
  );
}

export function EmptyState({
  title,
  children,
  action,
}: {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <Slip className="flex flex-col items-start gap-3 p-6">
      <h2 className="text-lg font-bold">{title}</h2>
      {children ? <p className="max-w-[56ch] text-ink-soft">{children}</p> : null}
      {action}
    </Slip>
  );
}

export function PageHeader({
  title,
  children,
  aside,
}: {
  title: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-4 pb-6">
      <div className="min-w-0">
        <h1 className="text-balance text-[1.75rem] font-bold leading-tight tracking-tight sm:text-3xl">{title}</h1>
        {children ? <div className="mt-1 text-ink-soft">{children}</div> : null}
      </div>
      {aside}
    </header>
  );
}
