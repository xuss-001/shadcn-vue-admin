<script setup lang="ts">
import { BasicPage } from '@/components/global-layout'

import { useGetTasksQuery } from '@/services/api/example-tasks.api'

import { columns } from './components/columns'
import DataTable from './components/data-table.vue'
import TaskCreate from './components/task-create.vue'
import TaskImport from './components/task-import.vue'

const { data: tasks, isPending: isLoading } = useGetTasksQuery()
const tableData = computed(() => tasks.value?.data ?? [])
</script>

<template>
  <BasicPage
    title="Tasks"
    description="Tasks description"
    sticky
  >
    <template #actions>
      <TaskImport />
      <TaskCreate />
    </template>
    <div class="overflow-x-auto">
      <DataTable :data="tableData" :columns="columns" :loading="isLoading" />
    </div>
  </BasicPage>
</template>
