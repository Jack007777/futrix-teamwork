<template>
  <div class="login-wrap">
    <div class="login-card">
      <h1>Teamwork Admin</h1>
      <el-form :model="form" label-position="top" @submit.prevent>
        <el-form-item label="Email">
          <el-input v-model="form.email" placeholder="you@company.com" />
        </el-form-item>
        <el-form-item label="Password">
          <el-input v-model="form.password" type="password" placeholder="••••••••" />
        </el-form-item>
        <el-button type="primary" class="full" @click="handleLogin">
          Login
        </el-button>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const auth = useAuthStore();

const form = reactive({
  email: "",
  password: ""
});

const handleLogin = () => {
  const fakeToken = "jwt-placeholder-token";
  auth.login(fakeToken);
  router.push("/customers");
};
</script>

<style scoped>
.login-wrap {
  min-height: calc(100vh - 64px);
  display: grid;
  place-items: center;
  background: radial-gradient(circle at top, #ffd89b 0%, #19547b 100%);
}
.login-card {
  width: 320px;
  background: #fff;
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
}
h1 {
  font-family: "Playfair Display", serif;
  margin-bottom: 16px;
}
.full {
  width: 100%;
}
</style>
