export const TIME_ZONE = "America/Argentina/Buenos_Aires";

/** Fecha de hoy (YYYY-MM-DD) en la zona horaria del usuario. */
export function todayISO(now: Date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Suma (o resta) días a una fecha YYYY-MM-DD, sin depender de la zona horaria. */
export function addDays(iso: string, days: number) {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + days));
  return date.toISOString().slice(0, 10);
}

function parse(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12));
}

/** "viernes 26 de diciembre" */
export function longDate(iso: string) {
  return new Intl.DateTimeFormat("es-AR", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(parse(iso));
}

/** "26 dic 2026" */
export function shortDate(iso: string) {
  return new Intl.DateTimeFormat("es-AR", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  })
    .format(parse(iso))
    .replace(/\./g, "");
}

/** "Hoy", "Ayer" o la fecha larga. */
export function relativeDay(iso: string, today = todayISO()) {
  if (iso === today) return "Hoy";
  if (iso === addDays(today, -1)) return "Ayer";
  return longDate(iso);
}

const MONTHS_SHORT = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

/** "dic" */
export function shortMonth(iso: string) {
  return MONTHS_SHORT[Number(iso.split("-")[1]) - 1];
}

/** Inicial del día de la semana: "L", "M", "X", "J", "V", "S", "D". */
export function weekdayInitial(iso: string) {
  const day = parse(iso).getUTCDay();
  return ["D", "L", "M", "X", "J", "V", "S"][day];
}

export function weekdayName(iso: string) {
  return new Intl.DateTimeFormat("es-AR", { timeZone: "UTC", weekday: "long" }).format(parse(iso));
}

/** Solo la primera letra en mayúscula: "sábado 26 de diciembre" -> "Sábado 26 de diciembre". */
export function capitalizeFirst(text: string) {
  return text.charAt(0).toLocaleUpperCase("es-AR") + text.slice(1);
}
