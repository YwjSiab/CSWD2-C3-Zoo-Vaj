// Pure functions so they're easy to test
export const Status = Object.freeze({ GOOD: "good", WARN: "warn", CRIT: "crit" });

export function evaluateCage({ foodPct, waterPct, cleanlinessPct, tempF, doorLocked }) {
  // Normalize
  const food = clamp(foodPct, 0, 100);
  const water = clamp(waterPct, 0, 100);
  const clean = clamp(cleanlinessPct, 0, 100);
  const temp  = Number.isFinite(tempF) ? tempF : 72;

  // Critical rules
  if (food < 10 || water < 10 || clean < 20) return Status.CRIT;
  if (!doorLocked) return Status.CRIT;
  if (temp < 50 || temp > 95) return Status.CRIT;

  // Warning rules
  if (food < 30 || water < 30 || clean < 50) return Status.WARN;
  if (temp < 60 || temp > 90) return Status.WARN;

  return Status.GOOD;
}

function clamp(v, min, max) { return Math.max(min, Math.min(max, Number(v) || 0)); }
