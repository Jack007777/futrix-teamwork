<template>
  <div class="panel">
    <h2>Customer Details</h2>
    <el-empty v-if="!customer" description="Select a customer" />
    <el-form v-else :model="local" label-position="top">
      <el-form-item label="Company Name">
        <el-input v-model="local.companyName" />
      </el-form-item>
      <el-form-item label="City">
        <el-input v-model="local.city" />
      </el-form-item>
      <el-form-item label="Contact Person">
        <el-input v-model="local.contactPerson" />
      </el-form-item>
      <el-form-item label="Email">
        <el-input v-model="local.email" />
      </el-form-item>
      <el-form-item label="Phone">
        <el-input v-model="local.phone" />
      </el-form-item>
      <el-form-item label="Tags">
        <el-select v-model="local.tags" multiple>
          <el-option v-for="tag in allTags" :key="tag" :label="tag" :value="tag" />
        </el-select>
      </el-form-item>
      <el-form-item label="Notes">
        <el-input v-model="local.notes" type="textarea" rows="4" />
      </el-form-item>
      <el-button type="primary" @click="emitSave">Save</el-button>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, watch } from "vue";

export interface Customer {
  id: string;
  companyName: string;
  city: string;
  contactPerson: string;
  email: string;
  phone: string;
  tags: string[];
  notes: string;
}

const props = defineProps<{
  customer: Customer | null;
}>();

const emit = defineEmits<{
  (e: "save", customer: Customer): void;
}>();

const local = reactive<Customer>({
  id: "",
  companyName: "",
  city: "",
  contactPerson: "",
  email: "",
  phone: "",
  tags: [],
  notes: ""
});

watch(
  () => props.customer,
  (value) => {
    if (value) Object.assign(local, value);
  },
  { immediate: true }
);

const allTags = computed(() => ["VIP", "Nordic", "Enterprise", "Trial"]);

const emitSave = () => {
  if (!local.id) return;
  emit("save", { ...local });
};
</script>

<style scoped>
.panel {
  background: #fff;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid #e0e0e0;
}
</style>
