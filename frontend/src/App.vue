<template>
  <el-container class="app-shell">
    <el-header class="app-header">
      <div class="brand">Futrix Teamwork</div>
      <el-menu mode="horizontal" :default-active="activePath" class="top-menu">
        <el-menu-item index="/customers" @click="go('/customers')">Customers</el-menu-item>
        <el-menu-item index="/mail" @click="go('/mail')">Mail</el-menu-item>
      </el-menu>
      <el-button type="danger" plain size="small" @click="logout">Logout</el-button>
    </el-header>
    <el-main class="app-main">
      <router-view />
    </el-main>
  </el-container>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "./stores/auth";

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const activePath = computed(() => route.path);

const go = (path: string) => {
  if (route.path !== path) router.push(path);
};

const logout = () => {
  auth.logout();
  router.push("/login");
};
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
  background: linear-gradient(160deg, #0f2027 0%, #203a43 55%, #2c5364 100%);
}
.app-header {
  display: flex;
  align-items: center;
  gap: 16px;
  color: #fff;
}
.brand {
  font-family: "Playfair Display", serif;
  font-size: 20px;
  letter-spacing: 0.5px;
}
.top-menu {
  flex: 1;
  background: transparent;
}
.app-main {
  background: rgba(255, 255, 255, 0.9);
  margin: 16px;
  border-radius: 12px;
  padding: 16px;
}
</style>
