import { z } from 'zod';

export const manpowerRequestSchema = z.object({
  company_name: z
    .string()
    .min(2, { message: 'Company name must be at least 2 characters long' })
    .max(150),
  contact_person: z
    .string()
    .min(2, { message: 'Contact person name is required' })
    .max(100),
  phone: z
    .string()
    .min(10, { message: 'Please enter a valid 10-digit mobile number' })
    .max(20),
  email: z
    .string()
    .email({ message: 'Please enter a valid business email address' }),
  worker_category: z.enum([
    'loading',
    'production',
    'unloading',
    'packing',
    'shifting',
    'all_type_labour',
    'skilled',
    'semi_skilled',
    'unskilled',
    'loading_unloading',
    'housekeeping',
    'security',
    'other',
  ]),
  worker_count: z.coerce
    .number()
    .int()
    .positive({ message: 'Worker count must be at least 1' })
    .max(2000, { message: 'For bulk deployments over 2000, please call our hotline directly' }),
  factory_location: z
    .string()
    .min(2, { message: 'Please specify the factory or plant location' })
    .max(150),
  duration_type: z.string().min(1, { message: 'Please select engagement duration' }),
  tentative_start_date: z
    .string()
    .min(1, { message: 'Please select an expected start date' }),
  notes: z.string().max(1000).optional(),
  consent_given: z.literal(true, {
    errorMap: () => ({ message: 'You must consent to the privacy policy to submit' }),
  }),
  // Honeypot field - must be empty
  _hp_company_website: z.string().max(0, { message: 'Spam detected' }).optional(),
});

export type ManpowerRequestInput = z.infer<typeof manpowerRequestSchema>;

export const workerRegistrationSchema = z.object({
  full_name: z
    .string()
    .min(2, { message: 'Full name as per Aadhaar is required' })
    .max(100),
  phone: z
    .string()
    .min(10, { message: 'Please enter a valid mobile number' })
    .max(20),
  skills: z.array(z.string()).min(1, { message: 'Please select at least one skill/trade' }),
  experience_years: z.coerce.number().int().min(0).max(45),
  preferred_location: z.string().min(2, { message: 'Preferred location is required' }),
  consent_given: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the employment consent terms' }),
  }),
  _hp_extra_field: z.string().max(0, { message: 'Spam detected' }).optional(),
});

export type WorkerRegistrationInput = z.infer<typeof workerRegistrationSchema>;
