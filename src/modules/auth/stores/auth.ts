import { defineStore } from "pinia";
import { computed, ref } from "vue";
import type { User } from "../model/user";
import {
  loginWithCredentials,
  logoutSession,
  type LoginCredentials,
} from "../services/auth.service";

export const useAuthStore = defineStore("auth", () => {
  const user = ref<User | null>(null);
  const isLoading = ref(false);
  const isAuthenticated = computed(() => !!user.value);

  async function login(credentials: LoginCredentials) {
    try {
      isLoading.value = true;
      user.value = await loginWithCredentials(credentials);
    } finally {
      isLoading.value = false;
    }
  }

  async function logout() {
    try {
      isLoading.value = true;
      await logoutSession();
      user.value = null;
    } finally {
      isLoading.value = false;
    }
  }

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
  };
});
