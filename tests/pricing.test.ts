import { describe, expect, it } from "vitest";
import { PRICING_REFERENCE, SOCIAL_PLANS, SOCIAL_PLAN_TERMS } from "@/lib/pricing";

describe("monthly social media plans", () => {
  it("keeps the figures the website shows", () => {
    expect(SOCIAL_PLANS.posts.monthly).toBe(15000);
    expect(SOCIAL_PLANS.postsAndReels.monthly).toBe(30000);
  });

  it("puts both plans and their terms in the AI pricing reference", () => {
    expect(PRICING_REFERENCE).toContain("8 posts a month: LKR 15,000 a month");
    expect(PRICING_REFERENCE).toContain("12 posts and 4 short reels a month: LKR 30,000 a month");
    expect(PRICING_REFERENCE).toContain(SOCIAL_PLAN_TERMS);
    expect(PRICING_REFERENCE).toContain("Do not state a monthly figure for care and hosting.");
  });
});
