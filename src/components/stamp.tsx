import { shortMonth } from "@/lib/dates";

type StampProps = {
  /** Fecha YYYY-MM-DD */
  date: string;
  tone?: "ink" | "red" | "green";
  /** Tamaño base de fuente en rem para escalar todo el sello. */
  size?: number;
  thump?: boolean;
  /** Versión chica para listas: sin el año. */
  compact?: boolean;
  className?: string;
};

/** Sello de goma con la fecha: la unidad visual del diario. */
export function Stamp({ date, tone = "ink", size = 1, thump = false, compact = false, className = "" }: StampProps) {
  const [year, , day] = date.split("-");
  const toneClass = tone === "red" ? "stamp-red" : tone === "green" ? "stamp-green" : "";
  return (
    <span
      className={`stamp ${toneClass} ${thump ? "stamp-thump" : ""} ${className}`}
      style={{ fontSize: `${size}rem` }}
      role="img"
      aria-label={`${Number(day)} de ${shortMonth(date)} de ${year}`}
    >
      <span className="stamp-meta">{shortMonth(date)}</span>
      <span className="stamp-day tabular">{Number(day)}</span>
      {compact ? null : <span className="stamp-meta tabular">{year}</span>}
    </span>
  );
}

/** Sello con texto libre (por ejemplo "Guardado"). */
export function WordStamp({
  children,
  tone = "green",
  thump = true,
}: {
  children: string;
  tone?: "ink" | "red" | "green";
  thump?: boolean;
}) {
  const toneClass = tone === "red" ? "stamp-red" : tone === "green" ? "stamp-green" : "";
  return (
    <span className={`stamp ${toneClass} ${thump ? "stamp-thump" : ""}`} style={{ fontSize: "0.95rem" }}>
      <span style={{ fontSize: "1.25em", letterSpacing: "0.1em" }}>{children}</span>
    </span>
  );
}
