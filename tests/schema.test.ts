import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("inquiry history schema", () => {
  const sql = readFileSync(resolve("supabase/migrations/0001_initial.sql"), "utf8").toLowerCase();
  it("keeps inquiries when a robot is deleted", () => expect(sql).toContain("references public.robots(id) on delete set null"));
  it("retains robot identity snapshots", () => {
    expect(sql).toContain("robot_name_snapshot text not null");
    expect(sql).toContain("robot_model_snapshot text not null");
  });
});
