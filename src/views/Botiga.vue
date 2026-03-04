<script setup>
import { onMounted } from 'vue';
import { useCoctelStore } from '@/stores/CoctelStore';
import { useOrderStore } from '@/stores/OrderStore';
// IMPORTANTE: Importamos CoctelCard, no Coctel
import Coctel from '@/views/Coctel.vue'; 

const coctelStore = useCoctelStore();
const orderStore = useOrderStore();

onMounted(() => {
  coctelStore.loadCocteles(); 
});

const gestionarCompra = (item) => {
  orderStore.addItem(item); 
};
</script>

<template>
  <div class="botiga-container">
    <h1 class="title">Nostra Carta de Còctels</h1>
    <div class="grid">
      <Coctel
        v-for="c in coctelStore.products" 
        :key="c.id" 
        :coctel="c" 
        @add="gestionarCompra" 
      />
    </div>
  </div>
</template>

<style scoped>
.botiga-container {
  padding: 80px 20px 20px; /* Espacio para que la NavBar fija no lo tape */
  background-color: #0b0e14;
  min-height: 100vh;
}

.title {
  color: #ff00ff;
  text-align: center;
  margin-bottom: 40px;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.grid {
  display: grid;
  /* Grid responsivo: tarjetas de mínimo 250px */
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
}
</style>