<script setup>
import { computed, ref, watch } from 'vue'
import Buscador from './components/Buscador.vue'
import Carrito from './components/Carrito.vue'
import ListaLibros from './components/ListaLibros.vue'
import Paginacion from './components/Paginacion.vue'
import libros from './data/libros.json'
import { cargarCarrito, guardarCarrito } from './utils/almacen.js'

const LIBROS_POR_PAGINA = 6

const busqueda = ref('')
const genero = ref('')
const orden = ref('')
const carrito = ref(cargarCarrito())
const pagina = ref(1)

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

const totalPaginas = computed(() => Math.ceil(librosFiltrados.value.length / LIBROS_POR_PAGINA))
const librosPagina = computed(() => {
  const inicio = (pagina.value - 1) * LIBROS_POR_PAGINA
  return librosFiltrados.value.slice(inicio, inicio + LIBROS_POR_PAGINA)
})

// Al cambiar un filtro se vuelve a la primera página
watch([busqueda, genero, orden], () => {
  pagina.value = 1
})

const unidades = computed(() => carrito.value.reduce((suma, linea) => suma + linea.cantidad, 0))

function anadirAlCarrito(libro) {
  const linea = carrito.value.find((l) => l.id === libro.id)
  if (linea) {
    linea.cantidad++
  } else {
    carrito.value.push({ id: libro.id, titulo: libro.titulo, precio: libro.precio, cantidad: 1 })
  }
}

function cambiarCantidad(id, cambio) {
  const linea = carrito.value.find((l) => l.id === id)
  linea.cantidad += cambio
  if (linea.cantidad <= 0) quitarDelCarrito(id)
}

function quitarDelCarrito(id) {
  carrito.value = carrito.value.filter((l) => l.id !== id)
}

// Detectar cambios de cantidad dentro de cada línea
watch(carrito, guardarCarrito, { deep: true })
</script>

<template>
  <nav class="navbar bg-dark sticky-top" data-bs-theme="dark">
    <div class="container">
      <span class="navbar-brand mb-0 h1">Librería Satorre</span>
      <button
        type="button"
        class="btn btn-outline-light"
        data-bs-toggle="offcanvas"
        data-bs-target="#carrito"
        aria-controls="carrito"
      >
        Carrito <span class="badge text-bg-warning">{{ unidades }}</span>
      </button>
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
    <ListaLibros :libros="librosPagina" @anadir="anadirAlCarrito" />
    <Paginacion v-if="totalPaginas > 1" v-model:pagina="pagina" :total="totalPaginas" />
  </main>

  <Carrito :lineas="carrito" @cambiar="cambiarCantidad" @quitar="quitarDelCarrito" />
</template>