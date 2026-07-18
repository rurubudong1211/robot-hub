import { z } from "zod";

export const quantityRanges = ["1", "2-5", "6-20", "21-50", "50+"] as const;

export const inquirySchema = z.object({
  robotId: z.string().min(1),
  robotName: z.string().trim().min(1).max(160),
  robotModel: z.string().trim().min(1).max(80),
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  country: z.string().trim().min(2).max(100),
  quantityRange: z.enum(quantityRanges),
  requirements: z.string().trim().min(10).max(3000),
  privacyAccepted: z.literal(true),
});

export function canPublishRobot(input: {
  nameEn?: string;
  nameZh?: string;
  summaryEn?: string;
  summaryZh?: string;
  descriptionEn?: string;
  descriptionZh?: string;
  capabilities?: Array<{ en?: string; zh?: string }>;
  useCases?: Array<{ en?: string; zh?: string }>;
  mainImageUrl?: string;
}) {
  const base = [
    input.nameEn,
    input.nameZh,
    input.summaryEn,
    input.summaryZh,
    input.descriptionEn,
    input.descriptionZh,
    input.mainImageUrl,
  ].every((value) => Boolean(value?.trim()));

  const paired = (items?: Array<{ en?: string; zh?: string }>) =>
    Boolean(items?.length) && items!.every((item) => Boolean(item.en?.trim() && item.zh?.trim()));

  return base && paired(input.capabilities) && paired(input.useCases);
}
