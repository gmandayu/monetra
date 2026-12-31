import { z } from 'zod';

const envSchema = z.object({
    MODE: z.string().min(1),
    DEV: z.boolean(),
    PROD: z.boolean(),
    VITE_APP_NAME: z.string().trim().min(1).default('Monetra'),
});

export const env = envSchema.parse(import.meta.env);
