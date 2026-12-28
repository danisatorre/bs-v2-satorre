<script setup>
import ListaLibros from './components/ListaLibros.vue'
import libros from './data/libros.json'
</script>

<template>
  <nav class="navbar bg-dark" data-bs-theme="dark">
    <div class="container">
      <span class="navbar-brand mb-0 h1">Librería Satorre</span>
    </div>
  </nav>

  <main class="container py-4">
    <h1 class="h3 mb-3">Catálogo</h1>
    <ListaLibros :libros="libros" />
  </main>
</template>