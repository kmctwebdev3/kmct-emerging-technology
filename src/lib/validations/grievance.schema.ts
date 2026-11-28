import { z } from 'zod';

export const grievanceSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  rollOrEmpId: z
    .string()
    .min(1, 'Roll number or Employee ID is required')
    .max(50, 'ID must be less than 50 characters'),
  email: z
    .string()
    .email('Invalid email address format')
    .max(254, 'Email must be less than 254 characters')
    .optional()
    .or(z.literal('')),
  department: z.string().min(1, 'Department is required').max(150),
  course: z.string().min(1, 'Course is required').max(100),
  complaint: z
    .string()
    .min(1, 'Complaint description is required')
    .max(5000, 'Complaint must be less than 5000 characters'),
  selectedCells: z
    .array(z.string())
    .min(1, 'Please select at least one grievance cell'),
  cellLabels: z.array(z.string()).optional(),
  isConfidential: z.boolean().default(true),
  referenceNumber: z.string().optional(),
});

export type GrievanceFormData = z.infer<typeof grievanceSchema>;
