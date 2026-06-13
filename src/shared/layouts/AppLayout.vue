<script setup lang="ts">
import { useAuthStore } from "@/modules/auth/stores/auth";
import AppHeader from "../components/AppHeader.vue";
import AppLoading from "../components/AppLoading.vue";
import AppMenu from "../components/AppMenu.vue";

const authStore = useAuthStore();
</script>

<template>
  <AppLoading v-if="authStore.isLoading" />
  <div v-else class="flex flex-col min-h-screen">
    <AppHeader />
    <div class="flex-1 flex">
      <aside class="w-64 bg-zinc-900 border-r border-zinc-800 p-4">
        <AppMenu />
      </aside>
      <main class="p-4">
        <RouterView />
      </main>
    </div>
  </div>
</template>
