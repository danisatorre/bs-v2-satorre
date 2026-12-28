<script setup>
const busqueda = defineModel('busqueda', { type: String })
const genero = defineModel('genero', { type: String })
const orden = defineModel('orden', { type: String })

defineProps({
  generos: { type: Array, required: true },
})
</script>

<template>
  <div class="row g-3 mb-4">
    <div class="col-12 col-md-6">
      <label for="busqueda" class="form-label">Buscar por título o autor</label>
      <input id="busqueda" v-model="busqueda" type="search" class="form-control" placeholder="Ej.: Orwell" />
    </div>
    <div class="col-6 col-md-3">
      <label for="genero" class="form-label">Género</label>
      <select id="genero" v-model="genero" class="form-select">
        <option value="">Todos</option>
        <option v-for="g in generos" :key="g" :value="g">{{ g }}</option>
      </select>
    </div>
    <div class="col-6 col-md-3">
      <label for="orden" class="form-label">Precio</label>
      <select id="orden" v-model="orden" class="form-select">
        <option value="">Sin ordenar</option>
        <option value="asc">De menor a mayor</option>
        <option value="desc">De mayor a menor</option>
      </select>
    </div>
  </div>
</template>