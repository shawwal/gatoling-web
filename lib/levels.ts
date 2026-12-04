/**
 * Streak levels.
 *
 * The bar measures your whole streak against the next milestone, so it never resets:
 * reach 7 days and the bar for the next level (14) is already half full.
 * It also never looks empty: a fresh streak still shows a small head start.
 */
const MILESTONES = [
  { days: 3, name: "Spark" },
  { days: 7, name: "Flame" },
  { days: 14, name: "Blaze" },
  { days: 30, name: "Wildfire" },
] as const;

/** Every 30 days in a row earns a monthly badge. */
export const REWARD_EVERY = 30;

const MIN_FILL = 0.12; // the "head start" so the bar is never empty

export type LevelInfo = {
  level: number; // the level you're working towards
  name: string;
  target: number; // streak length that completes this level
  daysLeft: number;
  fill: number; // 0–1, for the progress bar
};

export function levelFor(streak: number): LevelInfo {
  const s = Math.max(0, Math.floor(streak));
  const index = MILESTONES.findIndex((m) => s < m.days);

  let level: number;
  let name: string;
  let target: number;
  if (index !== -1) {
    level = index + 1;
    name = MILESTONES[index].name;
    target = MILESTONES[index].days;
  } else {
    // After the first month: one level per extra month
    const months = Math.floor(s / REWARD_EVERY); // completed months
    level = MILESTONES.length + months;
    name = `Month ${months + 1}`;
    target = (months + 1) * REWARD_EVERY;
  }

  return {
    level,
    name,
    target,
    daysLeft: target - s,
    fill: Math.max(MIN_FILL, Math.min(1, s / target)),
  };
}

/** Days until the next monthly badge (1–30). */
export function daysToNextReward(streak: number): number {
  return REWARD_EVERY - (Math.max(0, streak) % REWARD_EVERY);
}
