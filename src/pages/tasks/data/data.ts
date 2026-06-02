import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon, CircleCheckIcon, CircleHelpIcon, CircleIcon, CirclePlusIcon, TimerOffIcon } from '@lucide/vue'
import type { VNode } from 'vue'
import { h } from 'vue'

import type { TaskLabel, TaskPriority, TaskStatus } from './schema'
import { taskLabelSchema, taskPrioritySchema, taskStatusSchema } from './schema'

const statusMeta: Record<TaskStatus, { label: string; icon: VNode }> = {
  backlog: { label: 'Backlog', icon: h(CircleHelpIcon) },
  todo: { label: 'Todo', icon: h(CircleIcon) },
  'in progress': { label: 'In Progress', icon: h(TimerOffIcon) },
  done: { label: 'Done', icon: h(CircleCheckIcon) },
  canceled: { label: 'Canceled', icon: h(CirclePlusIcon) },
}

export const statuses = taskStatusSchema.options.map(value => ({
  value,
  ...statusMeta[value],
}))

const labelMeta: Record<TaskLabel, { label: string }> = {
  bug: { label: 'Bug' },
  feature: { label: 'Feature' },
  documentation: { label: 'Documentation' },
}

export const labels = taskLabelSchema.options.map(value => ({
  value,
  ...labelMeta[value],
}))

const priorityMeta: Record<TaskPriority, { label: string; icon: VNode }> = {
  low: { label: 'Low', icon: h(ArrowDownIcon) },
  medium: { label: 'Medium', icon: h(ArrowRightIcon) },
  high: { label: 'High', icon: h(ArrowUpIcon) },
}

export const priorities = taskPrioritySchema.options.map(value => ({
  value,
  ...priorityMeta[value],
}))
