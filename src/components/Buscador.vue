<script setup>
const busqueda = defineModel('busqueda', { type: String })
</script>

<template>
  <div class="mb-4">
    <label for="busqueda" class="form-label">Buscar por título o autor</label>
    <input id="busqueda" v-model="busqueda" type="search" class="form-control" placeholder="Ej.: Orwell" />
  </div>
</template>