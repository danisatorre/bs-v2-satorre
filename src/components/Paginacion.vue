<script setup>
const pagina = defineModel('pagina', { type: Number, required: true })

defineProps({
  total: { type: Number, required: true },
})
</script>

<template>
  <nav class="mt-4" aria-label="Páginas del catálogo">
    <ul class="pagination justify-content-center">
      <li class="page-item" :class="{ disabled: pagina === 1 }">
        <button type="button" class="page-link" :disabled="pagina === 1" @click="pagina--">Anterior</button>
      </li>
      <li v-for="n in total" :key="n" class="page-item" :class="{ active: n === pagina }">
        <button
          type="button"
          class="page-link"
          :aria-current="n === pagina ? 'page' : undefined"
          @click="pagina = n"
        >
          {{ n }}
        </button>
      </li>
      <li class="page-item" :class="{ disabled: pagina === total }">
        <button type="button" class="page-link" :disabled="pagina === total" @click="pagina++">
          Siguiente
        </button>
      </li>
    </ul>
  </nav>
</template>