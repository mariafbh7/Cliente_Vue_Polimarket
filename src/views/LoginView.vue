<template>
  <div class="login-wrapper">
    <Card class="login-card">
      <template #title>Ingreso Vendedor</template>

      <template #content>
        <div class="p-fluid" @submit.prevent>
          <div class="p-field">
            <label>Usuario / Email</label>
            <InputText v-model="form.username" autocomplete="off" />
          </div>

          <div class="p-field p-mt-3">
            <label>Contraseña</label>
            <Password v-model="form.password" toggleMask :feedback="false" />
          </div>

          <div class="p-field p-mt-3">
            <label>Token de acceso</label>
            <InputText v-model="form.token" autocomplete="off" />
          </div>

          <Button
              label="Ingresar"
              icon="pi pi-sign-in"
              class="p-mt-4 w-full"
              :loading="loading"
              @click="login"
          />

          <p v-if="error" class="p-error p-mt-2">{{ error }}</p>
        </div>
      </template>
    </Card>

    <Toast />
  </div>
</template>



<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'
import { useAuthStore } from '../stores/auth'
import { Api } from '../services/api'

import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Toast from 'primevue/toast'

const router = useRouter()
const toast = useToast()
const auth = useAuthStore()

const form = reactive({
  username: '',
  password: '',
  token: ''
})

const loading = ref(false)
const error = ref('')

async function login () {
  error.value = ''
  loading.value = true

  try {
    // 👇 enviamos exactamente lo mismo que probaste en Postman
    const { data } = await Api.loginSalesperson({
      username: form.username,
      password: form.password,
      token: form.token
    })

    console.log('Login response:', data)

    // Validamos autorización (según lo que devuelve el backend)
    if (data.estado_autorizacion !== 'Autorizado') {
      throw new Error('Usuario no autorizado')
    }

    // Guardamos token y algunos datos del usuario
    auth.login(data.token, {
      username: data.email,
      nombre: data.nombre
    })

    toast.add({
      severity: 'success',
      summary: 'Inicio de sesión exitoso',
      detail: `Bienvenido, ${data.nombre}`,
      life: 2500
    })

    router.push('/customers')
  } catch (e) {
    console.error(e)
    error.value =
        e?.response?.data?.message ||
        e?.message ||
        'Error al iniciar sesión'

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






<style scoped>

.login-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 3rem;
}

.login-card {
  width: 35rem;
  padding: 1rem;
}

.w-full {
  width: 100%;
}
</style>

