import { z } from 'zod';

export const requestCodeSchema = z.object({
  channel: z.enum(['phone', 'email']),
  address: z.string(),
});

export type IRequestCodeValues = z.infer<typeof requestCodeSchema>;
