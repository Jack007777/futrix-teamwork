import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import { useAuthStore } from "../stores/auth";
import Login from "../pages/Login.vue";
import Customers from "../pages/Customers.vue";
import Mail from "../pages/Mail.vue";

const routes: RouteRecordRaw[] = [
  { path: "/", redirect: "/customers" },
  { path: "/login", component: Login },
  { path: "/customers", component: Customers },
  { path: "/mail", component: Mail }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to) => {
  const auth = useAuthStore();
  if (to.path !== "/login" && !auth.isLoggedIn) {
    return "/login";
  }
  if (to.path === "/login" && auth.isLoggedIn) {
    return "/customers";
  }
});

export default router;
