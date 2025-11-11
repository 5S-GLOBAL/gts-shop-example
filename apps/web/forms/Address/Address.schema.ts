import { z } from 'zod';

export const addressSchema = z.object({
  zip_code: z.string().min(6).max(6),
  location: z.string().min(3),
  region: z.string().min(3),
  city: z.string().min(3),
  street: z.string().min(3),
  building: z.string().min(1),
  apartment: z.string().nullable(),
});

export type IAddressValues = z.infer<typeof addressSchema>;
