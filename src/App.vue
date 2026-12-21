<template>
  <div class="app">
    <header class="app-header">
      <h1>Справочник сотрудников</h1>
      <button class="btn-add" @click="showModal = true">+ Добавить</button>
    </header>

    <main class="app-main">
      <div v-if="loading" class="state-message">Загрузка...</div>
      <div v-else-if="error" class="state-message error">{{ error }}</div>
      <template v-else>
        <StatsBar :total-count="totalCount" :average-salary="averageSalary" />

        <FilterBar
          v-model:search="searchQuery"
          v-model:department="selectedDepartment"
          :departments="departments"
          @reset="resetFilters"
        />

        <EmployeeTable
          :employees="displayedEmployees"
          @sort="handleSort"
          @delete="handleDelete"
        />

        <EmployeeModal
          :visible="showModal"
          :departments="departments"
          @close="showModal = false"
          @add="handleAdd"
        />
      </template>
    </main>
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import { useEmployees } from './composables/useEmployees.js'
import EmployeeTable from './components/EmployeeTable.vue'
import FilterBar from './components/FilterBar.vue'
import EmployeeModal from './components/EmployeeModal.vue'
import StatsBar from './components/StatsBar.vue'

const {
  employees,
  loading,
  error,
  loadEmployees,
  addEmployee,
  removeEmployee,
  totalCount,
  averageSalary
} = useEmployees()

const searchQuery = ref('')
const selectedDepartment = ref('')
const sortState = ref({ key: 'id', order: 'asc' })
const showModal = ref(false)

onMounted(() => {
  loadEmployees()
})

const departments = computed(() => {
  const set = new Set(['IT', 'HR', 'Sales', ...employees.value.map(e => e.department)])
  return Array.from(set).sort()
})

const displayedEmployees = computed(() => {
  let arr = employees.value

  const q = searchQuery.value.trim().toLowerCase()
  if (q) {
    arr = arr.filter(e => e.name.toLowerCase().includes(q))
  }

  if (selectedDepartment.value) {
    arr = arr.filter(e => e.department === selectedDepartment.value)
  }

  const { key, order } = sortState.value
  const sorted = [...arr]
  sorted.sort((a, b) => {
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
  return sorted
})

function handleSort({ key, order }) {
  sortState.value = { key, order }
}

function resetFilters() {
  searchQuery.value = ''
  selectedDepartment.value = ''
}

function handleAdd(emp) {
  addEmployee(emp)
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

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.app-header h1 {
  margin: 0;
  font-size: 24px;
  color: #1a1a2e;
}

.btn-add {
  padding: 10px 18px;
  background: #4a90e2;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: background 0.15s;
}

.btn-add:hover {
  background: #3a7bc8;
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