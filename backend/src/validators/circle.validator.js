import { z } from "zod";

export const CIRCLE_TYPES = [
  "Family",
  "Friends",
  "Partner",
  "Roommates",
  "College Friends",
  "Work Team",
  "Custom",
];

export const createCircleSchema = z.object({
  name: z.string().trim().min(2, "Give your circle a name").max(60),
  type: z.enum(CIRCLE_TYPES),
  description: z.string().trim().max(280).optional().default(""),
  emoji: z.string().trim().min(1, "Pick an emoji"),
});
