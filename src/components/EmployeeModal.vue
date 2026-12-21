<template>
  <div v-if="visible" class="modal-overlay" @click.self="$emit('close')">
    <div class="modal">
      <div class="modal-header">
        <h2>Добавить сотрудника</h2>
        <button class="btn-close" @click="$emit('close')">×</button>
      </div>

      <form class="modal-body" @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="modal-name">Имя *</label>
          <input
            id="modal-name"
            v-model.trim="form.name"
            type="text"
            placeholder="Введите имя"
          />
          <span v-if="errors.name" class="error-text">{{ errors.name }}</span>
        </div>

        <div class="form-group">
          <label for="modal-department">Отдел *</label>
          <select id="modal-department" v-model="form.department">
            <option value="" disabled>Выберите отдел</option>
            <option v-for="d in departments" :key="d" :value="d">{{ d }}</option>
          </select>
          <span v-if="errors.department" class="error-text">{{ errors.department }}</span>
        </div>

        <div class="form-group">
          <label for="modal-salary">Зарплата, ₽ *</label>
          <input
            id="modal-salary"
            v-model.number="form.salary"
            type="number"
            min="0"
            placeholder="Например, 80000"
          />
          <span v-if="errors.salary" class="error-text">{{ errors.salary }}</span>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn-cancel" @click="$emit('close')">Отмена</button>
          <button type="submit" class="btn-submit">Добавить</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'

const props = defineProps({
  visible: { type: Boolean, default: false },
  departments: { type: Array, required: true }
})

const emit = defineEmits(['close', 'add'])

const form = reactive({
  name: '',
  department: '',
  salary: ''
})

const errors = reactive({
  name: '',
  department: '',
  salary: ''
})

function resetForm() {
  form.name = ''
  form.department = ''
  form.salary = ''
  errors.name = ''
  errors.department = ''
  errors.salary = ''
}

watch(() => props.visible, (val) => {
  if (val) resetForm()
})

function validate() {
  let ok = true
  errors.name = ''
  errors.department = ''
  errors.salary = ''

  if (!form.name) {
    errors.name = 'Имя обязательно'
    ok = false
  }

  if (!form.department) {
    errors.department = 'Выберите отдел'
    ok = false
  }

  if (form.salary === '' || form.salary === null || form.salary === undefined || Number(form.salary) <= 0 || isNaN(Number(form.salary))) {
    errors.salary = 'Зарплата должна быть больше 0'
    ok = false
  }

  return ok
}

function handleSubmit() {
  if (!validate()) return
  emit('add', {
    name: form.name,
    department: form.department,
    salary: Number(form.salary)
  })
  emit('close')
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;
}

.modal {
  background: #fff;
  border-radius: 12px;
  width: 100%;
  max-width: 440px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #eef0f4;
}

.modal-header h2 {
  margin: 0;
  font-size: 18px;
}

.btn-close {
  background: none;
  border: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #888;
}

.modal-body {
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 13px;
  color: #555;
  font-weight: 500;
}

.form-group input,
.form-group select {
  padding: 10px 12px;
  border: 1px solid #d9dfe7;
  border-radius: 6px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s;
}

.form-group input:focus,
.form-group select:focus {
  border-color: #4a90e2;
}

.error-text {
  color: #d9363e;
  font-size: 12px;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 8px;
}

.btn-cancel {
  padding: 9px 16px;
  background: #eef1f6;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.btn-submit {
  padding: 9px 16px;
  background: #4a90e2;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.15s;
}

.btn-submit:hover {
  background: #3a7bc8;
}
</style>