import { z } from 'zod';

export const NOTE_MAX_LENGTH = 200;

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Enter your email')
    .pipe(z.email('Enter a valid email, like name@company.com')),
  password: z.string().min(1, 'Enter your password'),
});

export type LoginErrors = z.core.$ZodFlattenedError<z.infer<typeof loginSchema>>['fieldErrors'];

export const failureNoteSchema = z
  .string()
  .trim()
  .min(1, 'Enter a reason for the failure')
  .max(NOTE_MAX_LENGTH, `Use ${NOTE_MAX_LENGTH} characters or fewer`);
