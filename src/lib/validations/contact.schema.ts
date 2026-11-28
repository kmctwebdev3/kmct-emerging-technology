import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().email('Invalid email format').max(254, 'Email must be less than 254 characters'),
  phone: z.string().max(50, 'Phone number is too long').optional(),
  purpose: z.string().min(1, 'Purpose is required').max(100, 'Purpose must be less than 100 characters'),
  message: z.string().min(1, 'Message is required').max(2000, 'Message must be less than 2000 characters'),
});

export type ContactFormData = z.infer<typeof contactSchema>;
