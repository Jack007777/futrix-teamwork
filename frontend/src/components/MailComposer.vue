<template>
  <div class="panel">
    <h2>Compose Mail</h2>
    <el-form label-position="top">
      <el-form-item label="Subject">
        <el-input v-model="localSubject" />
      </el-form-item>
      <el-form-item label="Body">
        <el-input v-model="localBody" type="textarea" rows="8" />
      </el-form-item>
      <el-button type="primary" @click="emitSend">Send</el-button>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";

const props = defineProps<{
  subject: string;
  body: string;
}>();

const emit = defineEmits<{
  (e: "update:subject", value: string): void;
  (e: "update:body", value: string): void;
  (e: "send"): void;
}>();

const localSubject = ref(props.subject);
const localBody = ref(props.body);

watch(localSubject, (value) => emit("update:subject", value));
watch(localBody, (value) => emit("update:body", value));
watch(
  () => props.subject,
  (value) => (localSubject.value = value)
);
watch(
  () => props.body,
  (value) => (localBody.value = value)
);

const emitSend = () => emit("send");
</script>

<style scoped>
.panel {
  background: #f4fffb;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid #bfe3d6;
}
</style>
