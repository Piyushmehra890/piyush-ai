import { describe, expect, it } from "vitest";
import { evaluateDetector } from "../components/portfolio/detector";

describe("fire & smoke simulator", () => {
  it("is normal with clean air", () => {
    const s = evaluateDetector({ smoke: false, flame: false, ppm: 200 });
    expect(s.alarm).toBe(false);
    expect(s.line1.trim()).toBe("SYSTEM: NORMAL");
  });
  it("alerts smoke when PPM is above threshold", () => {
    expect(evaluateDetector({ smoke: false, flame: false, ppm: 650 }).line1.trim()).toBe("ALERT! SMOKE");
  });
  it("alerts smoke from the toggle", () => {
    expect(evaluateDetector({ smoke: true, flame: false, ppm: 100 }).alarm).toBe(true);
  });
  it("flame takes priority", () => {
    expect(evaluateDetector({ smoke: true, flame: true, ppm: 900 }).line1.trim()).toBe("FIRE DETECTED!");
  });
  it("lines are 16 chars", () => {
    const s = evaluateDetector({ smoke: false, flame: true, ppm: 900 });
    expect(s.line1.length).toBe(16);
    expect(s.line2.length).toBe(16);
  });
});
