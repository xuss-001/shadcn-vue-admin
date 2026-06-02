import { z } from 'zod'

export const taskStatusSchema = z.enum(['backlog', 'todo', 'in progress', 'done', 'canceled'])
export type TaskStatus = z.infer<typeof taskStatusSchema>

export const taskLabelSchema = z.enum(['bug', 'feature', 'documentation'])
export type TaskLabel = z.infer<typeof taskLabelSchema>

export const taskPrioritySchema = z.enum(['low', 'medium', 'high'])
export type TaskPriority = z.infer<typeof taskPrioritySchema>

export const taskValidator = z.object({
  title: z.string().min(2).max(50),
  status: taskStatusSchema,
  label: taskLabelSchema,
  priority: taskPrioritySchema,
})

export type TaskValidator = z.infer<typeof taskValidator>
