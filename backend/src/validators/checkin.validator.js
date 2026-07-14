import { z } from "zod";

// Fixed mood set the frontend's mood picker offers.
export const MOODS = ["great", "good", "okay", "low", "rough"];

export const createCheckInSchema = z.object({
  mood: z.enum(MOODS),
  note: z.string().trim().max(280).optional(),
});
