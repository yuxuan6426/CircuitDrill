import { describe, it, expect, vi } from "vitest";
import { writeIfCurrent, describeSaveError } from "./progress";
function mock(raw: string | null) {
  return {
    getItem: () => raw,
    setItem: vi.fn((_key: string, v: string) => {
      raw = v;
    }),
    removeItem: vi.fn(() => {
      raw = null;
    }),
  };
}
describe("local progress snapshots", () => {
  it("advances only after successful saves", () => {
    const s = mock(null);
    const seen = writeIfCurrent(s, "key", null, "a");
    expect(writeIfCurrent(s, "key", seen, "b")).toBe("b");
    expect(s.getItem()).toBe("b");
  });
  it("keeps changes from a second tab during edits, recovery and migration", () => {
    const s = mock("recent");
    for (const value of ["stale", null]) {
      expect(() => writeIfCurrent(s, "key", "old", value)).toThrow("其他窗口");
      expect(() => writeIfCurrent(s, "key", null, value)).toThrow("其他窗口");
    }
    expect(s.setItem).not.toHaveBeenCalled();
    expect(s.removeItem).not.toHaveBeenCalled();
  });
  it("respects a reset and preserves unreadable storage", () => {
    const s = mock("bad");
    expect(() => writeIfCurrent(s, "key", undefined, "empty")).toThrow(
      "无法读取",
    );
    writeIfCurrent(s, "key", "bad", null);
    expect(() => writeIfCurrent(s, "key", "bad", "older")).toThrow("其他窗口");
    expect(s.getItem()).toBeNull();
  });
  it("reports quota and access failures", () => {
    expect(
      describeSaveError(new DOMException("", "QuotaExceededError")),
    ).toContain("空间不足");
    expect(describeSaveError(new DOMException("", "SecurityError"))).toContain(
      "导出",
    );
  });
});
