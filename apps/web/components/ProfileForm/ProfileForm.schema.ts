import { z } from 'zod';

export const profileSchema = z.object({
  avatar: z.string(),
  email: z.email(),
  phone: z.string(),
  first_name: z.string().min(2).max(96),
  last_name: z.string().min(2).max(96),
  middle_name: z.string().max(96).nullable().optional(),
  gender: z.enum(['female', 'male']),
  marketing_consent: z.literal<boolean>(true),
  personal_data_consent: z.literal<boolean>(true),
});

export type IProfileValues = z.infer<typeof profileSchema>;
