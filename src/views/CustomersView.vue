<template>
  <div class="page">
    <h2>Clientes</h2>

    <DataTable
        :value="rows"
        :loading="loading"
        stripedRows
        showGridlines
        paginator
        :rows="10"
        :rowsPerPageOptions="[5,10,20]"
        :filters="filters"
        filterDisplay="menu"
        :globalFilterFields="['nombre_cliente','numero_documento','telefono','direccion']"
    >
      <template #header>
        <div class="table-header">
          <span>Listado de clientes</span>

          <span class="p-input-icon-left">
            <i class="pi pi-search" />
            <InputText
                v-model="filters.global.value"
                placeholder="Buscar cliente..."
            />
          </span>
        </div>
      </template>

      <Column field="nombre_cliente" header="Nombre" sortable />
      <Column field="tipo_documento" header="Tipo Doc" sortable />
      <Column field="numero_documento" header="N° Doc" sortable />
      <Column field="telefono" header="Teléfono" />
      <Column field="direccion" header="Dirección" />

      <!-- FOOTER de la tabla -->
      <template #footer>
        <div class="table-footer">
          Total: <strong>{{ rows.length }}</strong> clientes
        </div>
      </template>

      <template #empty>No hay clientes para mostrar.</template>
    </DataTable>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import InputText from 'primevue/inputtext'
import { FilterMatchMode } from '@primevue/core/api'
import { Api } from '../services/api'

const rows = ref([])
const loading = ref(false)

const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS }
})

async function fetchCustomers () {
  loading.value = true
  try {
    const { data } = await Api.listCustomers()
    rows.value = Array.isArray(data) ? data : (data.customers || [])
  } catch (e) {
    console.error('Error listCustomers', e)
    rows.value = []
  } finally {
    loading.value = false
  }
}

onMounted(fetchCustomers)
</script>

<style scoped>
.page {
  padding: 1.5rem;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.table-footer {
  text-align: right;
  padding: 0.5rem 0;
  font-size: 0.9rem;
  color: #64748b;
}

.p-input-icon-left > i {
  margin-left: 0.5rem;
}
</style>

