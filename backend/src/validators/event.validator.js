import { z } from "zod";

export const createEventSchema = z.object({
  circleId: z.string().optional(),
  title: z.string().trim().min(2).max(80),
  type: z.enum(["event", "birthday", "anniversary"]).default("event"),
  date: z.coerce.date(),
});
