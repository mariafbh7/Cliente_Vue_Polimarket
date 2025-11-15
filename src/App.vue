<template>
  <div class="layout">
    <Menubar :model="items" class="top-menubar">
      <template #start>
        <div class="brand">
          <i class="pi pi-shopping-bag brand-icon"></i>
          <span class="brand-text">PoliMarket</span>
        </div>
      </template>

      <template #item="{ item, props }">
        <RouterLink v-if="item.to" :to="item.to" v-slot="{ href, navigate }" custom>
          <a :href="href" v-bind="props.action" @click="navigate">
            <span :class="item.icon" />
            <span>{{ item.label }}</span>
          </a>
        </RouterLink>
        <a v-else v-bind="props.action">
          <span :class="item.icon" />
          <span>{{ item.label }}</span>
        </a>
      </template>
    </Menubar>

    <div class="page-container">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import Menubar from 'primevue/menubar'
import { RouterLink } from 'vue-router'

const items = [
  { label: 'Inicio',    icon: 'pi pi-home',     to: '/' },
  { label: 'Clientes',  icon: 'pi pi-users',    to: '/customers' },
  { label: 'Productos', icon: 'pi pi-box',      to: '/products' },
  { label: 'Login',     icon: 'pi pi-sign-in',  to: '/login' },
  { label: 'Registrar', icon: 'pi pi-user-plus', to: '/salesperson/create' }
]
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Menú superior */
.top-menubar {
  border-radius: 0;
}

/* Marca PoliMarket */
.brand {
  display: flex;
  align-items: center;
  gap: .5rem;
  padding-left: .5rem;
}

.brand-icon {
  font-size: 1.3rem;
}

.brand-text {
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}

/* Contenido debajo del menú */
.page-container {
  padding: 1.5rem 2rem;
}
</style>
