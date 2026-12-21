<template>
  <div class="stats-bar">
    <div class="stat-card">
      <div class="stat-label">Всего сотрудников</div>
      <div class="stat-value">{{ totalCount }}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Средняя зарплата</div>
      <div class="stat-value">{{ formattedAverage }} ₽</div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  totalCount: { type: Number, required: true },
  averageSalary: { type: Number, required: true }
})

const formattedAverage = computed(() =>
  Number(props.averageSalary).toLocaleString('ru-RU')
)
</script>

<style scoped>
.stats-bar {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
}

.stat-card {
  flex: 1;
  background: #fff;
  border-radius: 8px;
  padding: 16px 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.stat-label {
  font-size: 13px;
  color: #666;
  margin-bottom: 6px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #1a1a2e;
}
</style>