<template>
  <div class="mail-layout">
    <div class="filters">
      <h2>Audience</h2>
      <el-input v-model="filterText" placeholder="Search customers" />
      <el-select v-model="selectedTags" multiple placeholder="Filter by tags">
        <el-option v-for="tag in tags" :key="tag" :label="tag" :value="tag" />
      </el-select>
      <div class="count">Recipients: {{ recipientCount }}</div>
    </div>
    <mail-composer
      :subject="subject"
      :body="body"
      @update:subject="subject = $event"
      @update:body="body = $event"
      @send="sendMail"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { http } from "../api/http";
import MailComposer from "../components/MailComposer.vue";

const tags = ["VIP", "Nordic", "Enterprise", "Trial"];
const customers = ref([
  { id: "1", tags: ["VIP", "Nordic"] },
  { id: "2", tags: ["Enterprise"] },
  { id: "3", tags: ["Trial"] }
]);

const filterText = ref("");
const selectedTags = ref<string[]>([]);
const subject = ref("");
const body = ref("");

const recipientCount = computed(() => {
  return customers.value.filter((c) => {
    const matchSearch = filterText.value === "" || c.id.includes(filterText.value);
    const matchTags =
      selectedTags.value.length === 0 ||
      selectedTags.value.every((tag) => c.tags.includes(tag));
    return matchSearch && matchTags;
  }).length;
});

const sendMail = async () => {
  await http.post("/mail/send", {
    subject: subject.value,
    body: body.value,
    tags: selectedTags.value
  });
};
</script>

<style scoped>
.mail-layout {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 16px;
}
.filters {
  background: #fff6e5;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid #f2d0a7;
}
.count {
  margin-top: 12px;
  font-weight: 600;
}
@media (max-width: 960px) {
  .mail-layout {
    grid-template-columns: 1fr;
  }
}
</style>
