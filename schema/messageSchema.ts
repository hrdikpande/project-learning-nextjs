import {boolean, number, string, z} from 'zod';

export const MessageSchema = z.object({
    content : z
    .string()
    .min(10,'message should be at least 10 char long')
    .max(200,"content must no longer than 200 characters ")
})