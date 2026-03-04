import { defineStore } from 'pinia'
import { groupBy } from 'lodash'

export const useOrderStore = defineStore('order', {
  state: () => ({
    // Cargamos los datos del localStorage si existen, si no, array vacío
    items: JSON.parse(localStorage.getItem('la-comanda')) || []
  }),

  getters: {
    totalPrice: (state) => {
      return state.items.reduce((acc, item) => acc + (item.precio * item.cantidad), 0)
    },
    groupedByType: (state) => groupBy(state.items, 'tipo')
  },

  actions: {
    // Función auxiliar para guardar en cada cambio
    saveToLocalStorage() {
      localStorage.setItem('la-comanda', JSON.stringify(this.items))
    },

    addItem(coctel) {
      const existingItem = this.items.find(i => i.id === coctel.id)
      if (existingItem) {
        existingItem.cantidad++
      } else {
        this.items.push({ ...coctel, cantidad: 1 })
      }
      this.saveToLocalStorage() // 💾 Guardamos
    },

    removeItem(coctelId) {
      const index = this.items.findIndex(i => i.id === coctelId)
      if (index !== -1) {
        if (this.items[index].cantidad > 1) {
          this.items[index].cantidad--
        } else {
          this.items.splice(index, 1)
        }
      }
      this.saveToLocalStorage() // 💾 Guardamos
    },

    clearOrder() {
      this.items = []
      this.saveToLocalStorage() // 💾 Limpiamos el guardado
      alert("Comanda enviada a barra! 🍸")
    }
  }
})