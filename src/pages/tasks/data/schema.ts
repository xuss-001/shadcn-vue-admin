import { z } from 'zod'

export const taskStatusSchema = z.enum(['backlog', 'todo', 'in progress', 'done', 'canceled'])
export type TaskStatus = z.infer<typeof taskStatusSchema>

export const taskLabelSchema = z.enum(['bug', 'feature', 'documentation'])
export type TaskLabel = z.infer<typeof taskLabelSchema>

export const taskPrioritySchema = z.enum(['low', 'medium', 'high'])
export type TaskPriority = z.infer<typeof taskPrioritySchema>

export const taskSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: taskStatusSchema,
  label: taskLabelSchema,
  priority: taskPrioritySchema,
})

export type Task = z.infer<typeof taskSchema>
