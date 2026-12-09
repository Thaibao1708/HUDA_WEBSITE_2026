export const AGE_GATE_DURATION_MS = 30 * 24 * 60 * 60 * 1000;

export function isAdultDecisionValid(value: string | null, now = Date.now()) {
  if (!value) return false;
  try {
    const decision = JSON.parse(value) as { expiresAt?: unknown };
    return (
      typeof decision.expiresAt === "number" &&
      Number.isFinite(decision.expiresAt) &&
      decision.expiresAt > now
    );
  } catch {
    return false;
  }
}
