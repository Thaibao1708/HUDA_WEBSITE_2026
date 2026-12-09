import { expect, test } from "@playwright/test";
import { AGE_GATE_DURATION_MS, isAdultDecisionValid } from "../components/layout/age-gate-state";

test("adult decision is valid through exactly 30 days and invalid after", () => {
  const now = 1_000;
  expect(AGE_GATE_DURATION_MS).toBe(30 * 24 * 60 * 60 * 1000);
  expect(isAdultDecisionValid(JSON.stringify({ expiresAt: now + AGE_GATE_DURATION_MS }), now)).toBe(
    true,
  );
  expect(isAdultDecisionValid(JSON.stringify({ expiresAt: now }), now)).toBe(false);
  expect(isAdultDecisionValid(JSON.stringify({ expiresAt: now - 1 }), now)).toBe(false);
  expect(isAdultDecisionValid("not-json", now)).toBe(false);
  expect(isAdultDecisionValid(null, now)).toBe(false);
  expect(isAdultDecisionValid("{}", now)).toBe(false);
  expect(isAdultDecisionValid('{"expiresAt":"later"}', now)).toBe(false);
  expect(isAdultDecisionValid('{"expiresAt":1e309}', now)).toBe(false);
});
