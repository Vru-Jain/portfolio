import { describe, it, expect } from "vitest";
import snapshot from "@/content/contributions.json";

describe("contributions snapshot", () => {
  it("covers a rolling year of days", () => {
    expect(snapshot.contributions.length).toBeGreaterThanOrEqual(360);
    expect(snapshot.contributions.length).toBeLessThanOrEqual(372);
  });

  it("has well-formed entries", () => {
    expect(snapshot.total).toBeGreaterThanOrEqual(0);
    for (const day of snapshot.contributions) {
      expect(day.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(day.level).toBeGreaterThanOrEqual(0);
      expect(day.level).toBeLessThanOrEqual(4);
    }
  });
});
