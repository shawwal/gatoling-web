import { levelFor } from "@/lib/levels";

/** Level progress bar. Never starts empty and never drops back to 0 on a new level. */
export function StreakBar({ streak, compact = false }: { streak: number; compact?: boolean }) {
  const info = levelFor(streak);
  const percent = Math.round(info.fill * 100);

  return (
    <div>
      {!compact && (
        <div className="mb-1.5 flex items-baseline justify-between gap-2 text-sm">
          <span className="font-semibold">
            Level {info.level} · {info.name}
          </span>
          <span className="text-muted">
            {streak} / {info.target} days
          </span>
        </div>
      )}
      <div
        role="progressbar"
        aria-label={`Level ${info.level} ${info.name}`}
        aria-valuemin={0}
        aria-valuemax={info.target}
        aria-valuenow={Math.min(streak, info.target)}
        aria-valuetext={`${streak} of ${info.target} days`}
        className={`overflow-hidden rounded-full border-[2.5px] border-line bg-white ${compact ? "h-3" : "h-5"}`}
      >
        <div
          className="h-full rounded-full bg-linear-to-r from-sun to-orange transition-[width] duration-700 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      {!compact && (
        <p className="mt-1.5 text-sm text-muted">
          {info.daysLeft === 1
            ? "Just 1 more day to reach the next level! 🔥"
            : `${info.daysLeft} more days to reach the next level.`}
        </p>
      )}
    </div>
  );
}
