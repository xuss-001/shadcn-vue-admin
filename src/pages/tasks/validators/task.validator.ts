import { z } from 'zod'

import { taskLabelSchema, taskPrioritySchema, taskStatusSchema } from '../data/schema'

export const taskValidator = z.object({
  title: z.string().min(2).max(50),
  status: taskStatusSchema,
  label: taskLabelSchema,
  priority: taskPrioritySchema,
})

export type TaskValidator = z.infer<typeof taskValidator>

export type { TaskLabel, TaskPriority, TaskStatus } from '../data/schema'
