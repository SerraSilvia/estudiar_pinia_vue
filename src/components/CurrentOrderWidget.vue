<script setup>
import { ref } from 'vue'
import { useOrderStore } from '@/stores/OrderStore'

const orderStore = useOrderStore()
const isVisible = ref(false) 

const toggleCart = () => {
  isVisible.value = !isVisible.value
}
</script>

<template>
  <div class="cart-wrapper">
    <div class="cart-trigger" @click="toggleCart">
      <span class="cart-icon">🛒</span>
      <span class="cart-badge" v-if="orderStore.items.length > 0">
        {{ orderStore.items.reduce((acc, i) => acc + i.cantidad, 0) }}
      </span>
      <span class="total-preview">{{ orderStore.totalPrice }}€</span>
    </div>

    <div v-if="isVisible" class="cart-modal-overlay" @click.self="toggleCart">
      <div class="cart-modal">
        <header class="modal-header">
          <h2>🍸 LA TEVA COMANDA</h2>
          <button @click="toggleCart" class="close-btn">×</button>
        </header>

        <div class="modal-body">
          <div v-if="orderStore.items.length === 0" class="empty-cart">
            La coctelera està buida...
          </div>

          <div v-else v-for="(grupo, tipo) in orderStore.groupedByType" :key="tipo" class="category-section">
            <h3 class="category-title">{{ tipo }}</h3>
            <ul class="item-list">
              <li v-for="item in grupo" :key="item.id" class="cart-item">
                <div class="item-info">
                  <span class="item-name">{{ item.nombre }}</span>
                  <span class="item-subtotal">{{ item.precio * item.cantidad }}€</span>
                </div>

                <div class="item-controls">
                  <button class="btn-qty" @click="orderStore.removeItem(item.id)">-</button>
                  <span class="qty-number">{{ item.cantidad }}</span>
                  <button class="btn-qty" @click="orderStore.addItem(item)">+</button>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <footer class="modal-footer" v-if="orderStore.items.length > 0">
          <div class="final-price">TOTAL: {{ orderStore.totalPrice }}€</div>
          <button class="checkout-btn" @click="orderStore.clearOrder(); toggleCart()">
            FINALITZAR COMANDA
          </button>
        </footer>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* (Mantengo tus estilos base y añado los de los botones) */
.cart-trigger {
  display: flex; align-items: center; gap: 8px; cursor: pointer;
  background: rgba(0, 242, 255, 0.1); padding: 5px 12px;
  border-radius: 20px; border: 1px solid #00f2ff;
}

.cart-badge {
  background: #ff00ff; color: white; font-size: 0.7rem;
  padding: 2px 6px; border-radius: 50%; font-weight: bold;
}

.cart-modal-overlay {
  position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
  background: rgba(0, 0, 0, 0.85); display: flex;
  justify-content: center; align-items: center; z-index: 9999;
}

.cart-modal {
  background: #0b0e14; border: 2px solid #ff00ff;
  width: 90%; max-width: 450px; border-radius: 12px; padding: 20px;
}

.modal-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #333; }
.modal-header h2 { color: #ff00ff; font-size: 1.2rem; }
.close-btn { background: none; border: none; color: white; font-size: 2rem; cursor: pointer; }

/* ESTILOS NUEVOS PARA LOS ITEMS */
.cart-item {
  display: flex; justify-content: space-between; align-items: center;
  padding: 12px 0; border-bottom: 1px solid #222;
}

.item-info { display: flex; flex-direction: column; }
.item-name { font-weight: bold; color: white; }
.item-subtotal { color: #00f2ff; font-size: 0.85rem; }

.item-controls {
  display: flex; align-items: center; gap: 12px;
  background: #1a1a1a; padding: 5px 10px; border-radius: 8px;
}

.btn-qty {
  background: transparent; border: 1px solid #ff00ff; color: #ff00ff;
  width: 24px; height: 24px; border-radius: 4px; cursor: pointer;
  font-weight: bold; transition: 0.2s;
}

.btn-qty:hover { background: #ff00ff; color: white; }

.qty-number { color: white; font-weight: bold; min-width: 20px; text-align: center; }

.category-title { color: #00f2ff; font-size: 0.8rem; margin-top: 20px; text-transform: uppercase; }
.item-list { list-style: none; padding: 0; }

.final-price { font-size: 1.4rem; text-align: right; margin: 15px 0; color: #ff00ff; }
.checkout-btn {
  width: 100%; padding: 12px; background: #00f2ff; border: none;
  font-weight: bold; cursor: pointer; text-transform: uppercase;
}
</style>