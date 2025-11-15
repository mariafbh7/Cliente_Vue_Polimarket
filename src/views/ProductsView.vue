<template>
  <div class="page">
    <h2>Productos</h2>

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
        :globalFilterFields="['nombre_producto','precio_unitario','stock']"
    >
      <template #header>
        <div class="table-header">
          <span>Listado de productos</span>

          <span class="p-input-icon-left">
            <i class="pi pi-search" />
            <InputText
                v-model="filters.global.value"
                placeholder="Buscar producto..."
            />
          </span>
        </div>
      </template>

      <Column field="nombre_producto" header="Producto" sortable />
      <Column field="precio_unitario" header="Precio" sortable />
      <Column field="stock" header="Stock" sortable />
      <Column field="id_proveedor" header="Proveedor" />

      <template #footer>
        <div class="table-footer">
          Total: <strong>{{ rows.length }}</strong> productos
        </div>
      </template>

      <template #empty>No hay productos para mostrar.</template>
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

async function fetchProducts () {
  loading.value = true
  try {
    const { data } = await Api.listProducts()
    rows.value = Array.isArray(data) ? data : (data.products || [])
  } catch (e) {
    console.error('Error listProducts', e)
    rows.value = []
  } finally {
    loading.value = false
  }
}

onMounted(fetchProducts)
</script>

<style scoped>
.page { padding: 1.5rem; }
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
.p-input-icon-left > i { margin-left: 0.5rem; }
</style>
