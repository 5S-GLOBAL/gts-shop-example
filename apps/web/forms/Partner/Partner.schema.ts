import { z } from 'zod';

export const partnerSchema = z.object({
  inn: z.string().refine((value) => value.length === 10 || value.length === 12),
});

export type IPartnerValues = z.infer<typeof partnerSchema>;
