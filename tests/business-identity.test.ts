import { describe, expect, it } from "vitest";
import businessIdentity from "@/data/canonical-business-identity.json";
import businessSettings from "@/content/settings/business.json";

describe("canonical business identity data", () => {
  it("uses the current first-party website for the business and both branches", () => {
    const canonicalWebsite = `${new URL(businessSettings.website).origin}/`;

    expect(businessIdentity.entity.canonicalWebsite).toBe(canonicalWebsite);
    expect(businessIdentity.branches.map((branch) => branch.website)).toEqual([
      canonicalWebsite,
      canonicalWebsite,
    ]);
  });
});
