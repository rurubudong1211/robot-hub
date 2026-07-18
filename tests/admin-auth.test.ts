import { beforeEach, describe, expect, it, vi } from "vitest";

const redirect = vi.fn((path: string) => { throw new Error(`REDIRECT:${path}`); });
const hasSupabaseConfig = vi.fn();
const createServerSupabase = vi.fn();

vi.mock("next/navigation", () => ({ redirect }));
vi.mock("@/lib/supabase/server", () => ({ hasSupabaseConfig, createServerSupabase }));

describe("admin route guard", () => {
  beforeEach(() => vi.clearAllMocks());

  it("redirects when Supabase is not configured", async () => {
    hasSupabaseConfig.mockReturnValue(false);
    const { requireAdmin } = await import("@/lib/admin");
    await expect(requireAdmin()).rejects.toThrow("REDIRECT:/admin/login?error=config");
  });

  it("redirects an unauthenticated visitor", async () => {
    hasSupabaseConfig.mockReturnValue(true);
    createServerSupabase.mockResolvedValue({ auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) } });
    const { requireAdmin } = await import("@/lib/admin");
    await expect(requireAdmin()).rejects.toThrow("REDIRECT:/admin/login");
  });
});
