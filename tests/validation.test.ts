import { describe, expect, it } from "vitest";
import { canPublishRobot, inquirySchema } from "@/lib/validation";

describe("inquiry validation", () => {
  const valid = { robotId: "robot-id", robotName: "Atlas H1", robotModel: "H1", name: "Alex Morgan", company: "Example Manufacturing", email: "alex@example.com", phone: "", country: "Germany", quantityRange: "2-5", requirements: "We need line-side material movement for two shifts.", privacyAccepted: true };
  it("accepts a complete inquiry", () => expect(inquirySchema.safeParse(valid).success).toBe(true));
  it("rejects an inquiry without server-side privacy consent", () => expect(inquirySchema.safeParse({ ...valid, privacyAccepted: false }).success).toBe(false));
  it("rejects an unsupported quantity range", () => expect(inquirySchema.safeParse({ ...valid, quantityRange: "100-200" }).success).toBe(false));
});

describe("robot publishing", () => {
  const complete = { nameEn: "Atlas", nameZh: "阿特拉斯", summaryEn: "Summary", summaryZh: "摘要", descriptionEn: "Description", descriptionZh: "说明", mainImageUrl: "/robot.png", capabilities: [{ en: "Lift", zh: "搬运" }], useCases: [{ en: "Handling", zh: "物料搬运" }] };
  it("allows a complete bilingual robot", () => expect(canPublishRobot(complete)).toBe(true));
  it("blocks incomplete translations", () => expect(canPublishRobot({ ...complete, summaryZh: "" })).toBe(false));
  it("blocks unpaired capability items", () => expect(canPublishRobot({ ...complete, capabilities: [{ en: "Lift", zh: "" }] })).toBe(false));
});
