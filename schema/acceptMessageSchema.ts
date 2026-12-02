import {boolean, number, string, z} from 'zod';

export const aceptingMessageSchema = z.object({
    isAceptingMessage : z.boolean(),
})