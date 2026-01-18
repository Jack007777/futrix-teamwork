<template>
  <div class="panel">
    <h2>Customers</h2>
    <el-input v-model="search" placeholder="Search by name, city, contact" @input="emitSearch" />
    <el-select v-model="tagFilter" multiple placeholder="Tags" @change="emitTags">
      <el-option v-for="tag in tags" :key="tag" :label="tag" :value="tag" />
    </el-select>
    <el-scrollbar height="420px" class="list">
      <el-card
        v-for="item in items"
        :key="item.id"
        class="list-item"
        :class="{ active: item.id === selectedId }"
        @click="emitSelect(item.id)"
      >
        <div class="title">{{ item.companyName }}</div>
        <div class="meta">{{ item.city }} · {{ item.contactPerson }}</div>
        <div class="tags">
          <el-tag v-for="tag in item.tags" :key="tag" size="small">{{ tag }}</el-tag>
        </div>
      </el-card>
    </el-scrollbar>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import type { Customer } from "./CustomerEditor.vue";

defineProps<{
  items: Customer[];
  tags: string[];
  selectedId: string;
}>();

const emit = defineEmits<{
  (e: "select", id: string): void;
  (e: "search", value: string): void;
  (e: "filter-tags", tags: string[]): void;
}>();

const search = ref("");
const tagFilter = ref<string[]>([]);

const emitSelect = (id: string) => emit("select", id);
const emitSearch = () => emit("search", search.value);
const emitTags = () => emit("filter-tags", tagFilter.value);
</script>

<style scoped>
.panel {
  background: #f7f7ff;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid #d3d3f0;
  display: grid;
  gap: 12px;
}
.list-item {
  margin-bottom: 12px;
  cursor: pointer;
}
.list-item.active {
  border: 2px solid #5c6bc0;
}
.title {
  font-weight: 700;
}
.meta {
  color: #666;
  font-size: 12px;
}
.tags {
  margin-top: 8px;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
</style>
