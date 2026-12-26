import { addDays, weekdayInitial } from "@/lib/dates";

/** Los últimos 7 días: los que tienen entrada quedan sellados. */
export function WeekStrip({ today, writtenDates }: { today: string; writtenDates: string[] }) {
  const written = new Set(writtenDates);
  const days = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));

  return (
    <ol className="flex gap-1.5" aria-label="Últimos siete días">
      {days.map((day) => {
        const done = written.has(day);
        const isToday = day === today;
        return (
          <li
            key={day}
            className={`flex w-9 flex-col items-center gap-0.5 rounded-[5px] border py-1.5 text-center sm:w-10 ${
              done
                ? "border-stamp bg-stamp text-white"
                : isToday
                  ? "border-stamp-red text-stamp-red"
                  : "border-rule-strong text-ink-soft"
            }`}
          >
            <span className="text-[0.7rem] font-semibold uppercase leading-none">{weekdayInitial(day)}</span>
            <span className="font-stamp tabular text-lg font-bold leading-none">{Number(day.slice(8))}</span>
            <span className="sr-only">
              {done ? ", con entrada" : isToday ? ", hoy, sin entrada todavía" : ", sin entrada"}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
