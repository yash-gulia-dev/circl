const ONLINE_WINDOW_MS = 5 * 60 * 1000; // 5 min
const AWAY_WINDOW_MS = 30 * 60 * 1000; // 30 min

/**
 * Derives a coarse presence status from `lastActiveAt` instead of
 * tracking live socket connections — good enough for v1's friend list
 * and worth revisiting once chat needs real-time presence anyway.
 */
export function presenceFromLastActive(lastActiveAt) {
  const elapsed = Date.now() - new Date(lastActiveAt).getTime();
  if (elapsed <= ONLINE_WINDOW_MS) return "online";
  if (elapsed <= AWAY_WINDOW_MS) return "away";
  return "offline";
}
