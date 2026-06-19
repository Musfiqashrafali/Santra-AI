import { describe, expect, it, vi } from "vitest";

const ensurePlatformSecrets = vi.fn();
const getIntegrationStatusWithDiscovery = vi.fn();
const from = vi.fn();

vi.mock("@/lib/secrets/platform-secrets", () => ({
  ensurePlatformSecrets,
}));

vi.mock("@/lib/integrations", () => ({
  getIntegrationStatusWithDiscovery,
}));

vi.mock("@/lib/supabase/admin", () => ({
  createAdminClient: () => ({ from }),
}));

describe("GET /api/health/integrations", () => {
  it("returns integration payload with schema status", async () => {
    getIntegrationStatusWithDiscovery.mockResolvedValue({ supabase: true, openai: true, llm: { ready: true } });
    from.mockReturnValue({ select: () => ({ limit: async () => ({ error: null }) }) });

    const { GET } = await import("../route");
    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(ensurePlatformSecrets).toHaveBeenCalled();
    expect(data.supabaseSchema).toBe(true);
    expect(data.openai).toBe(true);
  });
});
