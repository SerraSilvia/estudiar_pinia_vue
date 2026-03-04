<script setup>
// Solo Props y Emits. NADA de imports de otros componentes aquí.
defineProps(['coctel']);
defineEmits(['add']);
</script>

<template>
  <div class="card">
    <h3>{{ coctel.nombre }}</h3>
    <p>{{ coctel.tipo }} - {{ coctel.precio }}€</p>
    <button @click="$emit('add', coctel)">Añadir</button>
  </div>
</template>

<style scoped>
.card { border: 1px solid #ff00ff; padding: 1rem; border-radius: 10px; text-align: center; color: white;}
button { background: #00f2ff; border: none; padding: 5px 10px; cursor: pointer; margin-top: 10px; }
</style>