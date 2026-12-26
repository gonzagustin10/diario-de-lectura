import { addDays } from "@/lib/dates";

/**
 * Racha de días seguidos con al menos una entrada.
 * Si hoy todavía no escribiste, la racha sigue viva desde ayer.
 */
export function computeStreak(dates: string[], today: string) {
  const days = new Set(dates);
  let cursor = days.has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (days.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

/** "ideas, hábito  #memoria" -> ["ideas", "hábito", "memoria"] (únicas, en minúscula). */
export function parseTags(raw: string) {
  const seen = new Set<string>();
  for (const piece of raw.split(/[,;\n]+|\s#/)) {
    const tag = piece.replace(/^#/, "").trim().toLowerCase().replace(/\s+/g, "-");
    if (tag && tag.length <= 40) seen.add(tag);
  }
  return [...seen].slice(0, 12);
}
