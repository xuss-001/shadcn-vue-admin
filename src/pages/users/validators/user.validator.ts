import { z } from 'zod'

import { userRoleSchema, userStatusSchema } from '../data/schema'

export const userValidator = z.object({
  id: z.string().optional(),
  firstName: z.string(),
  lastName: z.string(),
  username: z.string(),
  email: z.email(),
  phoneNumber: z.string(),
  status: userStatusSchema,
  role: userRoleSchema,
})

export type UserValidator = z.infer<typeof userValidator>
