<template>
  <div class="customers-grid">
    <customer-list
      :items="filteredCustomers"
      :tags="availableTags"
      :selected-id="selectedId"
      @select="selectCustomer"
      @search="setSearch"
      @filter-tags="setTagFilter"
    />
    <customer-editor
      :customer="selectedCustomer"
      @save="saveCustomer"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { http } from "../api/http";
import CustomerList from "../components/CustomerList.vue";
import CustomerEditor, { Customer } from "../components/CustomerEditor.vue";

const customers = ref<Customer[]>([
  {
    id: "1",
    companyName: "Nordic Labs",
    city: "Helsinki",
    contactPerson: "Ava Li",
    email: "ava@nordic.com",
    phone: "+358 40 123 4567",
    tags: ["Nordic", "VIP"],
    notes: "Potential expansion in Q3."
  }
]);

const selectedId = ref("1");
const searchText = ref("");
const selectedTags = ref<string[]>([]);

const availableTags = computed(() => {
  const tagSet = new Set<string>();
  customers.value.forEach((c) => c.tags.forEach((t) => tagSet.add(t)));
  return Array.from(tagSet);
});

const filteredCustomers = computed(() => {
  return customers.value.filter((c) => {
    const matchSearch =
      c.companyName.toLowerCase().includes(searchText.value.toLowerCase()) ||
      c.city.toLowerCase().includes(searchText.value.toLowerCase()) ||
      c.contactPerson.toLowerCase().includes(searchText.value.toLowerCase());
    const matchTags =
      selectedTags.value.length === 0 ||
      selectedTags.value.every((tag) => c.tags.includes(tag));
    return matchSearch && matchTags;
  });
});

const selectedCustomer = computed(() => {
  return customers.value.find((c) => c.id === selectedId.value) || null;
});

const selectCustomer = (id: string) => {
  selectedId.value = id;
};

const setSearch = (value: string) => {
  searchText.value = value;
};

const setTagFilter = (tags: string[]) => {
  selectedTags.value = tags;
};

const saveCustomer = async (customer: Customer) => {
  await http.put(`/customers/${customer.id}`, customer);
  const idx = customers.value.findIndex((c) => c.id === customer.id);
  if (idx >= 0) customers.value[idx] = customer;
};
</script>

<style scoped>
.customers-grid {
  display: grid;
  grid-template-columns: 1.2fr 1.8fr;
  gap: 16px;
}
@media (max-width: 960px) {
  .customers-grid {
    grid-template-columns: 1fr;
  }
}
</style>
