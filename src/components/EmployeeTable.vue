<template>
  <div class="table-wrapper">
    <table class="employee-table">
      <thead>
        <tr>
          <th @click="sortBy('id')" class="sortable">
            ID
            <span class="sort-icon">{{ getSortIcon('id') }}</span>
          </th>
          <th @click="sortBy('name')" class="sortable">
            Имя
            <span class="sort-icon">{{ getSortIcon('name') }}</span>
          </th>
          <th @click="sortBy('department')" class="sortable">
            Отдел
            <span class="sort-icon">{{ getSortIcon('department') }}</span>
          </th>
          <th @click="sortBy('salary')" class="sortable">
            Зарплата
            <span class="sort-icon">{{ getSortIcon('salary') }}</span>
          </th>
          <th>Действия</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="employees.length === 0">
          <td colspan="5" class="empty">Сотрудники не найдены</td>
        </tr>
        <tr v-for="emp in employees" :key="emp.id">
          <td>{{ emp.id }}</td>
          <td>{{ emp.name }}</td>
          <td>{{ emp.department }}</td>
          <td>{{ formatSalary(emp.salary) }} ₽</td>
          <td>
            <button class="btn-delete" @click="$emit('delete', emp)">Удалить</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  employees: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['delete', 'sort'])

const sortKey = ref('id')
const sortOrder = ref('asc')

function sortBy(key) {
  if (sortKey.value === key) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = key
    sortOrder.value = 'asc'
  }
  emit('sort', { key: sortKey.value, order: sortOrder.value })
}

function getSortIcon(key) {
  if (sortKey.value !== key) return '↕'
  return sortOrder.value === 'asc' ? '↑' : '↓'
}

function formatSalary(value) {
  return Number(value).toLocaleString('ru-RU')
}
</script>

<style scoped>
.table-wrapper {
  overflow-x: auto;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.employee-table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
}

.employee-table th,
.employee-table td {
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid #eef0f4;
}

.employee-table th {
  background: #f7f9fc;
  font-weight: 600;
  color: #333;
  user-select: none;
}

.employee-table th.sortable {
  cursor: pointer;
  transition: background 0.15s;
}

.employee-table th.sortable:hover {
  background: #eaf0f8;
}

.sort-icon {
  font-size: 0.8em;
  margin-left: 4px;
  color: #888;
}

.employee-table tbody tr:hover {
  background: #f9fbfd;
}

.empty {
  text-align: center;
  color: #888;
  padding: 24px;
}

.btn-delete {
  padding: 6px 12px;
  background: #ff4d4f;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.15s;
}

.btn-delete:hover {
  background: #d9363e;
}
</style>