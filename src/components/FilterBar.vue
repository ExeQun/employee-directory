<template>
  <div class="filter-bar">
    <div class="filter-item">
      <label for="search">Поиск по имени</label>
      <input
        id="search"
        type="text"
        :value="search"
        @input="$emit('update:search', $event.target.value)"
        placeholder="Введите имя..."
      />
    </div>

    <div class="filter-item">
      <label for="department">Отдел</label>
      <select
        id="department"
        :value="department"
        @change="$emit('update:department', $event.target.value)"
      >
        <option value="">Все отделы</option>
        <option v-for="d in departments" :key="d" :value="d">{{ d }}</option>
      </select>
    </div>

    <button class="btn-reset" @click="$emit('reset')">Сбросить</button>
  </div>
</template>

<script setup>
defineProps({
  search: { type: String, default: '' },
  department: { type: String, default: '' },
  departments: { type: Array, required: true }
})
defineEmits(['update:search', 'update:department', 'reset'])
</script>

<style scoped>
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-end;
  padding: 16px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  margin-bottom: 20px;
}

.filter-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.filter-item label {
  font-size: 13px;
  color: #666;
  font-weight: 500;
}

.filter-item input,
.filter-item select {
  padding: 8px 12px;
  border: 1px solid #d9dfe7;
  border-radius: 6px;
  font-size: 14px;
  min-width: 200px;
  outline: none;
  transition: border-color 0.15s;
}

.filter-item input:focus,
.filter-item select:focus {
  border-color: #4a90e2;
}

.btn-reset {
  padding: 9px 16px;
  background: #eef1f6;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  color: #333;
  transition: background 0.15s;
}

.btn-reset:hover {
  background: #e0e5ee;
}
</style>