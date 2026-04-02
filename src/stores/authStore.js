import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    role:  localStorage.getItem('role')  || null,
    user:  null,
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    isAdmin:    (state) => state.role === 'admin',
    isEtudiant: (state) => state.role === 'etudiant',
  },

  actions: {
    setAuth(token, role, user = null) {
      this.token = token
      this.role  = role
      this.user  = user
      localStorage.setItem('token', token)
      localStorage.setItem('role',  role)
    },

    logout() {
      this.token = null
      this.role  = null
      this.user  = null
      localStorage.removeItem('token')
      localStorage.removeItem('role')
    }
  }
})