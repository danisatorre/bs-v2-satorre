<script setup>
import { computed, ref } from 'vue'
import Buscador from './components/Buscador.vue'
import ListaLibros from './components/ListaLibros.vue'
import libros from './data/libros.json'

const busqueda = ref('')

// Quitar acentos y pasar todo a minúsculas
function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

// Recalcular cuando cambia la búsqueda
const librosFiltrados = computed(() => {
  const texto = normalizar(busqueda.value.trim())
  return libros.filter(
    (libro) => normalizar(libro.titulo).includes(texto) || normalizar(libro.autor).includes(texto),
  )
})
</script>

<template>
  <nav class="navbar bg-dark" data-bs-theme="dark">
    <div class="container">
      <span class="navbar-brand mb-0 h1">Librería Satorre</span>
    </div>
  </nav>

  <main class="container py-4">
    <h1 class="h3 mb-3">Catálogo</h1>
    <Buscador v-model:busqueda="busqueda" />
    <ListaLibros :libros="librosFiltrados" />
  </main>
</template>