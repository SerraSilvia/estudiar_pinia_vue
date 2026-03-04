<script setup>
import NavBar from '@/components/NavBar.vue'

import { ref } from 'vue'

// Usuarios (Elige uno como "activo" para pasarlo por props)
const usuarios = ref([
  { id: 1, nombre: "David", rol: "Master Mixer" },
  { id: 2, nombre: "Silvia", rol: "Cocktail Queen" },
  { id: 3, nombre: "Diana", rol: "Aprendiz" }
])

// Cócteles (Para el catálogo)
const cocteles = ref([
  { "id": 1, "name": "Piña Colada", "type": "Tropical", "price": 12, "image": "pina.jpg" },
  { "id": 2, "name": "Mojito", "type": "Refrescante", "price": 10, "image": "mojito.jpg" },
  { "id": 3, "name": "Margarita", "type": "Clásico", "price": 11, "image": "margarita.jpg" },
  { "id": 4, "name": "Negroni", "type": "Fuerte", "price": 13, "image": "negroni.jpg" },
  { "id": 5, "name": "Daiquiri Fresa", "type": "Tropical", "price": 12, "image": "daiquiri.jpg" }
])

// Usuario seleccionado actualmente (para pasar a la NavBar)
const usuarioActivo = ref(usuarios.value[0])

</script>


<template>
  <header>
    <NavBar :usuario="usuarioActivo" />
  </header>

  <main>
    <RouterView />
  </main>
  
</template>

<style scoped>
body {
  margin: 0;
  padding-top: 60px; /* Misma altura que la NavBar */
}
</style>