import { z } from 'zod';

export const PHONE_OPTIONS = {
  mask: '+_ (___) ___-__-__',
  replacement: { _: /\d/ },
  showMask: true,
};

export const checkoutSchema = z.object({
  delivery_type: z.enum(['courier', 'pickup']),
  delivery_address: z.object({
    id: z.string().nonempty(),
  }),
  recipient: z.object({
    last_name: z.string().min(2),
    first_name: z.string().min(2),
    middle_name: z.string().nullable(),
    phone: z.string().nonempty(),
    email: z.email().nonempty(),
  }),
  passport: z.object({
    series: z.string().length(4),
    number: z.string().length(6),
    issued_at: z.string().nonempty(),
    issued_by: z.string().nonempty(),
  }),
  marketing_consent: z.boolean(),
  personal_data_consent: z.boolean(),
});

export type ICheckoutValues = z.infer<typeof checkoutSchema>;
