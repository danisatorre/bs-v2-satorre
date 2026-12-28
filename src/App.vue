<script setup>
import { computed, ref } from 'vue'
import Buscador from './components/Buscador.vue'
import ListaLibros from './components/ListaLibros.vue'
import libros from './data/libros.json'

const busqueda = ref('')
const genero = ref('')
const orden = ref('')

// Eliminar los generos repetidos
const generos = [...new Set(libros.map((libro) => libro.genero))].sort()

// Quitar acentos y pasar todo a minúsculas
function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

// Recalcular cuando cambia la búsqueda
const librosFiltrados = computed(() => {
  const texto = normalizar(busqueda.value.trim())
  const resultado = libros.filter((libro) => {
    const coincideTexto =
      normalizar(libro.titulo).includes(texto) || normalizar(libro.autor).includes(texto)
    const coincideGenero = genero.value === '' || libro.genero === genero.value
    return coincideTexto && coincideGenero
  })
  if (orden.value === 'asc') resultado.sort((a, b) => a.precio - b.precio)
  if (orden.value === 'desc') resultado.sort((a, b) => b.precio - a.precio)
  return resultado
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
    <Buscador
      v-model:busqueda="busqueda"
      v-model:genero="genero"
      v-model:orden="orden"
      :generos="generos"
    />
    <p class="text-body-secondary" aria-live="polite">
      {{ librosFiltrados.length }} {{ librosFiltrados.length === 1 ? 'libro' : 'libros' }}
    </p>
    <ListaLibros :libros="librosFiltrados" />
  </main>
</template>