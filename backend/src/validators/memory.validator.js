import { z } from "zod";

export const createMemorySchema = z.object({
  imageUrl: z.string().url(),
  caption: z.string().trim().max(280).optional(),
});
