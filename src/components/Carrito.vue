<script setup>
import { computed } from 'vue'
import { formatearPrecio } from '../utils/precio.js'

const props = defineProps({
  lineas: { type: Array, required: true },
})
defineEmits(['cambiar', 'quitar'])

const total = computed(() =>
  props.lineas.reduce((suma, linea) => suma + linea.precio * linea.cantidad, 0),
)
</script>

<template>
  <aside id="carrito" class="offcanvas offcanvas-end" tabindex="-1" aria-labelledby="titulo-carrito">
    <div class="offcanvas-header border-bottom">
      <h2 id="titulo-carrito" class="offcanvas-title h5">Tu carrito</h2>
      <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Cerrar"></button>
    </div>

    <div class="offcanvas-body">
      <p v-if="lineas.length === 0" class="text-body-secondary">El carrito está vacío.</p>
      <ul v-else class="list-group list-group-flush">
        <li v-for="linea in lineas" :key="linea.id" class="list-group-item px-0">
          <div class="d-flex justify-content-between gap-2">
            <span class="fw-medium">{{ linea.titulo }}</span>
            <span>{{ formatearPrecio(linea.precio * linea.cantidad) }}</span>
          </div>
          <div class="d-flex justify-content-between align-items-center mt-2">
            <div class="btn-group btn-group-sm" role="group" :aria-label="`Cantidad de ${linea.titulo}`">
              <button
                type="button"
                class="btn btn-outline-secondary"
                aria-label="Quitar una unidad"
                @click="$emit('cambiar', linea.id, -1)"
              >
                −
              </button>
              <span class="btn btn-outline-secondary disabled text-body">{{ linea.cantidad }}</span>
              <button
                type="button"
                class="btn btn-outline-secondary"
                aria-label="Añadir una unidad"
                @click="$emit('cambiar', linea.id, 1)"
              >
                +
              </button>
            </div>
            <button type="button" class="btn btn-sm btn-link text-danger" @click="$emit('quitar', linea.id)">
              Quitar
            </button>
          </div>
        </li>
      </ul>
    </div>

    <div class="border-top p-3 d-flex justify-content-between fs-5 fw-bold">
      <span>Total</span>
      <span>{{ formatearPrecio(total) }}</span>
    </div>
  </aside>
</template>