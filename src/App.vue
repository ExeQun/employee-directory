<template>
  <div class="app">
    <header class="app-header">
      <h1>Справочник сотрудников</h1>
    </header>

    <main class="app-main">
      <div v-if="loading" class="state-message">Загрузка...</div>
      <div v-else-if="error" class="state-message error">{{ error }}</div>
      <template v-else>
        <EmployeeTable :employees="employees" @delete="handleDelete" />
      </template>
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useEmployees } from './composables/useEmployees.js'
import EmployeeTable from './components/EmployeeTable.vue'

const { employees, loading, error, loadEmployees, removeEmployee } = useEmployees()

onMounted(() => {
  loadEmployees()
})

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