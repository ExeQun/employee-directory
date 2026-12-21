<template>
  <div class="app">
    <header class="app-header">
      <h1>Справочник сотрудников</h1>
    </header>

    <main class="app-main">
      <div v-if="loading" class="state-message">Загрузка...</div>
      <div v-else-if="error" class="state-message error">{{ error }}</div>
      <template v-else>
        <EmployeeTable
          :employees="sortedEmployees"
          @sort="handleSort"
          @delete="handleDelete"
        />
      </template>
    </main>
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import { useEmployees } from './composables/useEmployees.js'
import EmployeeTable from './components/EmployeeTable.vue'

const { employees, loading, error, loadEmployees, removeEmployee } = useEmployees()

const sortState = ref({ key: 'id', order: 'asc' })

onMounted(() => {
  loadEmployees()
})

const sortedEmployees = computed(() => {
  const { key, order } = sortState.value
  const arr = [...employees.value]
  arr.sort((a, b) => {
    let va = a[key]
    let vb = b[key]
    if (key === 'salary' || key === 'id') {
      va = Number(va)
      vb = Number(vb)
    } else {
      va = String(va).toLowerCase()
      vb = String(vb).toLowerCase()
    }
    if (va < vb) return order === 'asc' ? -1 : 1
    if (va > vb) return order === 'asc' ? 1 : -1
    return 0
  })
  return arr
})

function handleSort({ key, order }) {
  sortState.value = { key, order }
}

function handleDelete(emp) {
  if (confirm(`Удалить сотрудника «${emp.name}»?`)) {
    removeEmployee(emp.id)
  }
}
</script>

<style scoped>
.app {
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px;
}

.app-header h1 {
  margin: 0 0 24px;
  font-size: 24px;
  color: #1a1a2e;
}

.state-message {
  padding: 32px;
  text-align: center;
  color: #666;
}

.state-message.error {
  color: #d9363e;
}
</style>