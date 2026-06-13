import { createRouter, createWebHistory } from "vue-router";
import { routes } from "./routes";
import { useAuthStore } from "@/modules/auth/stores/auth";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();

  if (
    to.name !== "Auth" &&
    to.meta.requiresAuth &&
    !authStore.isAuthenticated
  ) {
    return { name: "Auth", query: { redirect: to.fullPath } };
  }

  if (authStore.isAuthenticated && to.name === "Auth") {
    const redirect = to.query.redirect;

    if (typeof redirect === "string" && redirect.startsWith("/")) {
      return redirect;
    }

    return { name: "Home" };
  }
});

export default router;
