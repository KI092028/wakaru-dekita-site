import { cn } from "@/lib/utils";
import { TABLE_SIZE, cellStatus, type Progress } from "@/lib/quiz/progress";

const STATUS_STYLE = {
  untouched: "bg-muted border-border",
  learning: "bg-primary/25 border-primary/40",
  mastered: "bg-success/35 border-success",
  weak: "bg-danger/15 border-danger",
} as const;

const LEGEND = [
  { status: "mastered", label: "マスター" },
  { status: "learning", label: "れんしゅう中" },
  { status: "weak", label: "にがて" },
  { status: "untouched", label: "まだ" },
] as const;

const mark = { untouched: "", mastered: "✓", learning: "●", weak: "△" };
const numbers = Array.from({ length: TABLE_SIZE }, (_, i) => i + 1);

/** 九九81マスの習得状況を表で示す。 */
export function TimesTableGrid({ progress }: { progress: Progress }) {
  return (
    <div>
      <div className="grid grid-cols-[1.25rem_repeat(9,minmax(0,1fr))] gap-[3px]">
        <span aria-hidden />
        {numbers.map((b) => (
          <span key={`head-${b}`} className="text-center text-[10px] leading-4 text-muted-foreground">
            {b}
          </span>
        ))}

        {numbers.map((a) => (
          <div key={`row-${a}`} className="contents">
            <span className="flex items-center justify-center text-[10px] text-muted-foreground">
              {a}
            </span>
            {numbers.map((b) => {
              const status = cellStatus(progress, a, b);
              const label = LEGEND.find((item) => item.status === status)?.label;
              return (
                <span
                  key={b}
                  role="img"
                  aria-label={`${a} × ${b}　${label}`}
                  title={`${a} × ${b}　${label}`}
                  className={cn(
                    "grid aspect-square place-items-center rounded border text-xs leading-none",
                    STATUS_STYLE[status]
                  )}
                >
                  {mark[status]}
                </span>
              );
            })}
          </div>
        ))}
      </div>

      <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
        {LEGEND.map(({ status, label }) => (
          <li key={status} className="flex items-center gap-1">
            <span
              className={cn(
                "grid h-5 w-5 place-items-center rounded border text-xs",
                STATUS_STYLE[status]
              )}
            >
              {mark[status]}
            </span>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
