<style scoped>
.register-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 3rem;
}

.register-card {
  width: 35rem;
  padding: 1rem;
}

.title {
  display: flex;
  align-items: center;
  gap: .6rem;
  font-size: 1.4rem;
  font-weight: bold;
}

.field {
  margin-bottom: 1.5rem;
}

:deep(.p-inputtext),
:deep(.p-password) {
  height: 2.8rem;
  font-size: 1rem;
}

.w-full {
  width: 100%;
}

.created-panel {
  margin-top: 2rem;
  padding: 1rem 1.5rem;
  border-radius: 1rem;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  font-size: .95rem;
}

.created-panel h3 {
  margin-bottom: .5rem;
  font-size: 1.05rem;
  font-weight: 600;
}
</style>




<script setup>
import { reactive, ref } from 'vue'
import { useToast } from 'primevue/usetoast'

import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Toast from 'primevue/toast'

import { Api } from '../services/api'

const toast = useToast()
const loading = ref(false)
const error = ref('')

const form = reactive({
  tipoDocumento: 'CC',
  numeroDocumento: '',
  nombre: '',
  email: '',
  username: '',
  password: ''
})

const creado = ref(null)

async function create () {
  error.value = ''
  loading.value = true
  creado.value = null

  try {
    const payload = {
      tipo_documento: form.tipoDocumento,
      numero_documento: form.numeroDocumento,
      nombre: form.nombre,
      email: form.email,
      password: form.password
    }

    const { data } = await Api.createSalesperson(payload)
    console.log('Create salesperson response:', data)

    creado.value = data

    toast.add({
      severity: 'success',
      summary: 'Vendedor creado',
      detail: 'El vendedor fue registrado correctamente',
      life: 2500
    })
  } catch (e) {
    console.error(e)
    error.value = e?.response?.data?.message || 'Error al crear vendedor'
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: error.value,
      life: 3000
    })
  } finally {
    loading.value = false
  }
}
</script>




<template>
  <div class="register-wrapper">
    <Toast />
    <Card class="register-card">
      <template #title>
        <h2 class="title">
          <i class="pi pi-user-plus"></i> Registro de Vendedor
        </h2>
      </template>

      <template #content>
        <form @submit.prevent="create" class="p-fluid formgrid grid">

          <!-- Tipo documento -->
          <div class="field col-12">
            <label for="tipoDoc">Tipo documento</label>
            <InputText id="tipoDoc" v-model="form.tipoDocumento" />
          </div>

          <!-- Número documento -->
          <div class="field col-12">
            <label for="numDoc">Número documento</label>
            <InputText id="numDoc" v-model="form.numeroDocumento" />
          </div>

          <!-- Nombre -->
          <div class="field col-12">
            <label for="nombre">Nombre</label>
            <InputText id="nombre" v-model="form.nombre" />
          </div>

          <!-- Email -->
          <div class="field col-12">
            <label for="email">Email</label>
            <InputText id="email" v-model="form.email" />
          </div>

          <div class="field col-12">
            <label for="username">Usuario (opcional)</label>
            <InputText
                id="username"
                v-model="form.username"
                placeholder="Puedes usar el mismo email"
            />
          </div>

          <!-- Contraseña -->
          <div class="field col-12">
            <label for="pass">Contraseña</label>
            <Password
                id="pass"
                v-model="form.password"
                toggleMask
                :feedback="false"
            />
          </div>

          <div class="col-12 mt-2">
            <Button
                type="submit"
                label="Crear vendedor"
                icon="pi pi-user-plus"
                class="w-full"
                :loading="loading"
            />
          </div>

          <p v-if="error" class="p-error col-12 mt-2">
            {{ error }}
          </p>
        </form>

        <div v-if="creado" class="created-panel">
          <h3>Datos de acceso generados</h3>
          <p><strong>Usuario:</strong> {{ creado.username }}</p>
          <p><strong>Contraseña:</strong> {{ creado.password }}</p>
          <p><strong>Token:</strong> {{ creado.token }}</p>
          <p><strong>Estado autorización:</strong> {{ creado.estado_autorizacion }}</p>
        </div>
      </template>
    </Card>
  </div>
</template>

