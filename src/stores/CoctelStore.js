import { defineStore } from 'pinia'

// ✅ IMPORTANTE: Debe tener 'export const' y el nombre exacto
export const useCoctelStore = defineStore('coctel', {
  state: () => ({
    products: [
      { id: 1, nombre: "Mojito", precio: 8 },
      { id: 2, nombre: "Margarita", precio: 9 },
      { id: 3, nombre: "Piña Colada", precio: 10 },
      { id: 4, nombre: "Daiquiri", precio: 8 },
      { id: 5, nombre: "Negroni", precio: 11 }
    ]
  }),
  actions: {
    loadCocteles() {
      console.log("Còctels carregats!");
    }
  }
})