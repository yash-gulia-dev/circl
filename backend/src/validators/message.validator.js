 import { z } from "zod"; 

export const createMessageSchema = z
  .object({
    content: z.string().trim().max(2000).optional(),
    imageUrl: z.string().url().optional(),
  })
  .refine((data) => data.content || data.imageUrl, {
    message: "Message needs text or an image.",
  });
