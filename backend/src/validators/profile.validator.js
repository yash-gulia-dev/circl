import { z } from "zod";

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  avatarUrl: z.string().url().optional(),
  bio: z.string().trim().max(280).optional(),
  birthday: z.coerce.date().optional(),
  anniversary: z.coerce.date().optional(),
});

export const importantDateSchema = z.object({
  label: z.string().trim().min(2).max(60),
  date: z.coerce.date(),
});
