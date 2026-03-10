import { defineStore } from "pinia"

export const useCounterStore = defineStore('myUsersStore  ', {
  state: () => ({ users: [] }),
  getters: {
    doubleCount: (state) => state.users,
  },
  actions: {
    increment() {
      this.users.push()
    },
  },
})