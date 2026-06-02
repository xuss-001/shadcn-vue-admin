<script lang="ts" setup>
import { toast } from 'vue-sonner'

import { ModalClose, ModalDescription, ModalFooter, ModalHeader, ModalTitle } from '@/components/prop-ui/modal'
import { useDeleteTaskMutation } from '@/services/api/example-tasks.api'

import type { Task } from '../data/schema'

const props = defineProps<{
  task: Task
}>()
const emits = defineEmits(['close'])

const { mutate: deleteTaskMutate, isPending: isDeleting } = useDeleteTaskMutation()

function handleRemove() {
  deleteTaskMutate(props.task.id, {
    onSuccess: () => {
      toast(`The following task has been deleted:`, {
        description: h('pre', { class: 'mt-2 w-[340px] rounded-md bg-slate-950 p-4' }, h('code', { class: 'text-white' }, JSON.stringify(props.task, null, 2))),
      })
      emits('close')
    },
  })
}
</script>

<template>
  <div>
    <ModalHeader>
      <ModalTitle>
        Delete this task: {{ task.id }} ?
      </ModalTitle>
      <ModalDescription>
        You are about to delete a task with the ID {{ task.id }}. This action cannot be undone.
      </ModalDescription>
    </ModalHeader>

    <ModalFooter>
      <ModalClose as-child>
        <UiButton variant="outline">
          Cancel
        </UiButton>
      </ModalClose>

      <ModalClose as-child>
        <UiButton variant="destructive" @click="handleRemove" :disabled="isDeleting">
          Delete
        </UiButton>
      </ModalClose>
    </ModalFooter>
  </div>
</template>
