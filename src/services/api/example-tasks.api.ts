import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { toast } from 'vue-sonner'

import type { IResponse } from '../types/response.type'

import mockTasksRaw from '@/pages/tasks/data/tasks.json'

export type TaskStatus = 'backlog' | 'todo' | 'in progress' | 'done' | 'canceled'
export type TaskLabel = 'bug' | 'feature' | 'documentation'
export type TaskPriority = 'low' | 'medium' | 'high'

export interface ITask {
  id: string
  title: string
  description?: string
  status: TaskStatus
  label: TaskLabel
  priority: TaskPriority
}

const mockData: ITask[] = mockTasksRaw as ITask[]

let nextId = 10000
function generateId(): string {
  return `TASK-${++nextId}`
}

function generateReturnData<T>(data: T, success: boolean = true): IResponse<T> {
  return {
    data,
    extra: {},
    code: 200,
    message: 'success',
    success,
  }
}

export function useGetTasksQuery() {
  return useQuery<IResponse<ITask[]>, Error>({
    queryKey: ['useGetTasksQuery'],
    queryFn: async () => {
      return await new Promise<IResponse<ITask[]>>((resolve) => {
        setTimeout(() => {
          resolve(generateReturnData(mockData))
        }, 500)
      })
    },
  })
}

export function useGetTaskByIdQuery(id: string) {
  return useQuery<IResponse<ITask>, Error>({
    queryKey: ['useGetTaskQuery', id],
    queryFn: async () => {
      const response = await new Promise<ITask | undefined>((resolve, reject) => {
        setTimeout(() => {
          const task = mockData.find(item => item.id === id)
          if (!task)
            reject(new Error('Task not found'))
          resolve(task)
        }, 500)
      })
      if (!response) {
        throw new Error('Task not found')
      }
      return generateReturnData(response)
    },
  })
}

export function useUpdateTaskMutation(id: string) {
  const queryClient = useQueryClient()

  return useMutation<IResponse<ITask>, Error, Partial<Omit<ITask, 'id'>>>({
    mutationKey: ['useUpdateTaskMutation', id],
    mutationFn: async (data) => {
      return await new Promise<IResponse<ITask>>((resolve, reject) => {
        setTimeout(() => {
          const task = mockData.find(item => item.id === id)
          if (!task) {
            reject(new Error('Task not found'))
            return
          }
          Object.assign(task, data)
          resolve(generateReturnData(task))
        }, 300)
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGetTaskQuery', id] })
      queryClient.invalidateQueries({ queryKey: ['useGetTasksQuery'] })
    },
    onError: (error) => {
      toast.error('Failed to update task.', {
        description: error.message,
      })
    },
  })
}

export function useCreateTaskMutation() {
  const queryClient = useQueryClient()

  return useMutation<IResponse<ITask>, Error, Omit<ITask, 'id'>>({
    mutationKey: ['useCreateTaskMutation'],
    mutationFn: async (data) => {
      return await new Promise<IResponse<ITask>>((resolve) => {
        setTimeout(() => {
          const newTask: ITask = {
            id: generateId(),
            ...data,
          }
          mockData.push(newTask)
          resolve(generateReturnData(newTask))
        }, 300)
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGetTasksQuery'] })
    },
    onError: (error) => {
      toast.error('Failed to create task.', {
        description: error.message,
      })
    },
  })
}

export function useDeleteTaskMutation() {
  const queryClient = useQueryClient()

  return useMutation<IResponse<boolean>, Error, string>({
    mutationKey: ['useDeleteTaskMutation'],
    mutationFn: async (id) => {
      return await new Promise<IResponse<boolean>>((resolve, reject) => {
        setTimeout(() => {
          const index = mockData.findIndex(item => item.id === id)
          if (index === -1) {
            reject(new Error('Task not found'))
            return
          }
          mockData.splice(index, 1)
          resolve(generateReturnData(true))
        }, 300)
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGetTasksQuery'] })
    },
    onError: (error) => {
      toast.error('Failed to delete task.', {
        description: error.message,
      })
    },
  })
}
