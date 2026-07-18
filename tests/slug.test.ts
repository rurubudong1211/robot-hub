import { describe, expect, it } from "vitest";
import { nextAvailableSlug, slugify } from "@/lib/slug";

describe("slug generation", () => {
  it("creates a lowercase URL-safe slug", () => {
    expect(slugify("Unitree Robotics / G1", "robot")).toBe("unitree-robotics-g1");
  });

  it("normalizes accented Latin characters", () => {
    expect(slugify("Robotique Légère", "category")).toBe("robotique-legere");
  });

  it("uses a fallback when the source has no Latin characters", () => {
    expect(slugify("人形机器人", "category")).toBe("category");
  });

  it("adds the first available numeric suffix", () => {
    expect(nextAvailableSlug("atlas-h1", ["atlas-h1", "atlas-h1-2", "atlas-h1-4"])).toBe("atlas-h1-3");
  });
});