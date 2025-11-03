import 'dotenv/config';
import { z } from 'zod';

export const envSchema = z
  .object({
    PORT: z.string().min(1, 'PORT is required.').transform(Number),
    RESEND_API_KEY: z.string().min(1, 'RESEND_API_KEY is required.'),
    RESEND_FROM_EMAIL: z.string().min(1, 'RESEND_FROM_EMAIL is required.'),
  })
  .passthrough();

type envType = z.infer<typeof envSchema>;

const envParsed = envSchema.safeParse(process.env);

if (!envParsed.success) {
  console.error('❌ Config validation error:', envParsed.error.format());
  throw new Error('Invalid environment variables');
}

export const envs: envType = {
  PORT: envParsed.data.PORT,
  RESEND_API_KEY: envParsed.data.RESEND_API_KEY,
  RESEND_FROM_EMAIL: envParsed.data.RESEND_FROM_EMAIL,
};
