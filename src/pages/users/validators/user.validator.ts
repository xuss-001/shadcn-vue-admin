import { z } from 'zod'

import { userRoleSchema, userStatusSchema } from '../data/schema'

export const userValidator = z.object({
  id: z.string().min(1).optional(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  username: z.string().min(1),
  email: z.email(),
  phoneNumber: z.string().min(1),
  status: userStatusSchema,
  role: userRoleSchema,
})

export type UserValidator = z.infer<typeof userValidator>
