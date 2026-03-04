import { defineStore } from 'pinia';

// 1. Asegúrate de usar 'export const' para que coincida con el import { useUserSessionStore }
export const useUserSessionStore = defineStore('userSession', {
  
  // 2. Estado inicial: El nombre por defecto que pide el examen
  state: () => ({
    userName: "Guest Bartender"
  }),

  // 3. Getters (Opcional, por si quieres transformar el nombre)
  getters: {
    upperName: (state) => state.userName.toUpperCase()
  },

  // 4. Acciones (Aquí podrías añadir la lógica para cambiar el nombre si fuera necesario)
  actions: {
    setUserName(newName) {
      this.userName = newName;
    }
  }
});