<script setup>
import { formatearPrecio } from '../utils/precio.js'

defineProps({
  libro: { type: Object, required: true },
})
defineEmits(['anadir'])
</script>

<template>
  <article class="card h-100 shadow-sm">
    <div class="portada card-img-top" :style="{ backgroundColor: libro.color }" aria-hidden="true">
      <span class="portada-titulo">{{ libro.titulo }}</span>
      <span class="portada-autor">{{ libro.autor }}</span>
    </div>
    <div class="card-body d-flex flex-column">
      <span class="badge text-bg-secondary align-self-start mb-2">{{ libro.genero }}</span>
      <h2 class="card-title h5 mb-1">{{ libro.titulo }}</h2>
      <p class="card-text text-body-secondary">{{ libro.autor }} · {{ libro.anyo }}</p>
      <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-auto">
        <span class="fs-5 fw-bold">{{ formatearPrecio(libro.precio) }}</span>
        <button type="button" class="btn btn-primary btn-sm" @click="$emit('anadir')">
          Añadir al carrito
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.portada {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 11rem;
  padding: 1.25rem;
  color: #fff;
  /* Franja oscura a la izquierda que imita el lomo */
  box-shadow: inset 0.6rem 0 0 rgb(0 0 0 / 25%);
  padding-left: 1.75rem;
}

.portada-titulo {
  font-family: Georgia, serif;
  font-size: 1.4rem;
  line-height: 1.2;
}

.portada-autor {
  font-size: 0.85rem;
}
</style>