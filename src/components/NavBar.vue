<script setup>
// 1. IMPORTANTE: No importamos la store aquí si usamos Props.
import CurrentOrderWidget from '@/components/CurrentOrderWidget.vue'

// 2. Definimos la Prop que recibimos de App.vue
defineProps(['usuario']); 
</script>

<template>
  <nav class="navbar">
    <div class="nav-left">
      <div class="logo">COCKTAIL<span class="highlight">BAR</span></div>
      <div class="nav-links">
        <RouterLink to="/" class="nav-item">HOME</RouterLink>
        <RouterLink to="/botiga" class="nav-item">CARTA</RouterLink>
      </div>
    </div>

    <div class="nav-right">
      <div class="user-info" v-if="usuario">
        <span class="user-name">👤 {{ usuario.nombre }}  |  </span>
        <small class="user-role">{{ usuario.rol }}</small>
      </div>
      
      <div class="cart-container">
        <CurrentOrderWidget />
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* Estilos Globales de la NavBar (Fondo oscuro, borde inferior brillante) */
.navbar {
  height: 60px;
  background-color: #0b0e14; /* Fondo oscuro tipo terminal */
  display: flex;
  justify-content: space-between; /* Separa izquierda de derecha */
  align-items: center;
  padding: 0 20px;
  border-bottom: 2px solid #ff00ff; /* Borde inferior Magenta brillante */
  box-shadow: 0 0 15px rgba(255, 0, 255, 0.3); /* Resplandor Magenta */
  color: white;
  font-family: 'Orbitron', sans-serif; /* Tipografía futurista (asegúrate de tenerla o usa sans-serif) */
  position: fixed; /* Mantiene la barra fija arriba */
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000; /* Asegura que esté por encima de todo */
  box-sizing: border-box;
}

/* --- ESTILOS BLOQUE IZQUIERDO --- */
.nav-left {
  display: flex;
  align-items: center;
  gap: 30px; /* Espacio entre Logo y Enlaces */
}

.logo {
  font-size: 1.2rem;
  font-weight: bold;
  letter-spacing: 2px;
}

.logo .highlight {
  color: #ff00ff; /* Magenta para destacar */
  text-shadow: 0 0 5px rgba(255, 0, 255, 0.5);
}

.nav-links {
  display: flex;
  gap: 15px; /* Espacio entre enlaces */
}

/* Estilos para los enlaces RouterLink */
.nav-item {
  text-decoration: none;
  color: #e0e0e0;
  font-size: 0.8rem;
  text-transform: uppercase;
  transition: all 0.3s ease;
  border-bottom: 1px solid transparent;
  padding-bottom: 3px;
}

/* Efecto hover Cyan brillante para los enlaces */
.nav-item:hover {
  color: #00f2ff; /* Cyan brillante */
  border-bottom: 1px solid #00f2ff;
  text-shadow: 0 0 5px rgba(0, 242, 255, 0.5);
}

/* --- ESTILOS BLOQUE DERECHO --- */
.nav-right {
  display: flex;
  align-items: center;
  gap: 20px; /* Espacio entre Usuario y Carrito */
}

.user-info {
  font-size: 0.8rem;
  color: #e0e0e0;
}

.cart-container {
  display: flex;
  align-items: center;
  gap: 8px; /* Espacio entre icono y widget */
}

.cart-icon {
  font-size: 1.3rem; /* Tamaño del icono 🛒 */
}
</style>