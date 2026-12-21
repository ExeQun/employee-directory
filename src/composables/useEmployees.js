import { ref, computed } from 'vue'

const STORAGE_KEY = 'employees_data'

export function useEmployees() {
  const employees = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Загрузка: сначала из localStorage, если нет — из JSON
  async function loadEmployees() {
    loading.value = true
    error.value = null
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        employees.value = JSON.parse(saved)
      } else {
        const response = await fetch('/employees.json')
        if (!response.ok) throw new Error('Не удалось загрузить данные')
        const data = await response.json()
        employees.value = data
        saveToStorage()
      }
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees.value))
  }

  function addEmployee(employee) {
    const maxId = employees.value.reduce((m, e) => Math.max(m, e.id), 0)
    const newEmp = {
      id: maxId + 1,
      name: employee.name.trim(),
      department: employee.department,
      salary: Number(employee.salary)
    }
    employees.value.push(newEmp)
    saveToStorage()
  }

  function removeEmployee(id) {
    employees.value = employees.value.filter(e => e.id !== id)
    saveToStorage()
  }

  const totalCount = computed(() => employees.value.length)

  const averageSalary = computed(() => {
    if (employees.value.length === 0) return 0
    const sum = employees.value.reduce((acc, e) => acc + Number(e.salary), 0)
    return Math.round(sum / employees.value.length)
  })

  return {
    employees,
    loading,
    error,
    loadEmployees,
    addEmployee,
    removeEmployee,
    totalCount,
    averageSalary
  }
}