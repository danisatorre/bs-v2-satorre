<script setup>
import { formatearPrecio } from '../utils/precio.js'

defineProps({
  libro: { type: Object, required: true },
})
</script>

<template>
  <article class="card h-100 shadow-sm">
    <div class="card-body d-flex flex-column">
      <span class="badge text-bg-secondary align-self-start mb-2">{{ libro.genero }}</span>
      <h2 class="card-title h5 mb-1">{{ libro.titulo }}</h2>
      <p class="card-text text-body-secondary">{{ libro.autor }} · {{ libro.anyo }}</p>
      <p class="fs-5 fw-bold mt-auto mb-0">{{ formatearPrecio(libro.precio) }}</p>
    </div>
  </article>
</template>