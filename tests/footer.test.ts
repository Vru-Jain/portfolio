import { describe, it, expect } from "vitest";
import { formatIST } from "@/components/site/ist-clock";

describe("formatIST", () => {
  it("formats UTC noon as 17:30 IST", () => {
    const d = new Date(Date.UTC(2026, 0, 1, 12, 0));
    expect(formatIST(d)).toBe("17:30 IST");
  });

  it("formats UTC 20:00 as 01:30 IST next day", () => {
    const d = new Date(Date.UTC(2026, 0, 1, 20, 0));
    expect(formatIST(d)).toBe("01:30 IST");
  });
});
