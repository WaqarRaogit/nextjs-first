import {z} from 'zod';

export const isAcceptingMessages = z.object({
    acceptMessage: z.boolean(),
})