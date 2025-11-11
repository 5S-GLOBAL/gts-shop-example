import { z } from 'zod';

export const profileSchema = z.object({
  avatar: z.string(),
  email: z.email(),
  phone: z.string(),
  first_name: z.string().max(96),
  last_name: z.string().max(96),
  middle_name: z.string().max(96).nullable().optional(),
  gender: z.enum(['female', 'male']),
  marketing_consent: z.boolean(),
  personal_data_consent: z.boolean(),
  passport: z
    .object({
      series: z.string().length(4),
      number: z.string().length(6),
      issued_at: z.string().nonempty(),
      issued_by: z.string().nonempty(),
    })
    .nullable(),
});

export type IProfileValues = z.infer<typeof profileSchema>;
