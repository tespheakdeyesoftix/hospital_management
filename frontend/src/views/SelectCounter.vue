<template>
  <div class="fix-container">
    <!-- Heading -->
    <div class="mb-6">
      <h2 class="text-center m-0 text-4xl">
        Select a counter to continue.
      </h2>
    </div>

    <!-- Listbox -->
    <Listbox
      v-model="selectedItem"
      :options="data"
      option-label="counter_name"
      dataKey="id"
      class="w-full"
    >
      <template #item="slotProps">
        <span class="text">{{ slotProps.option.counter_name }}</span>
      </template>
    </Listbox>

    <!-- Save button -->
    <button
      @click="saveSelection"
      :disabled="loading"
      class="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 relative text-lg font-medium"
    >
      <!-- Loader absolute positioned on the left -->
      <span
        v-if="loading"
        class="loader absolute left-4 top-1/2 -translate-y-1/2"
      ></span>

      <!-- Text always centered -->
      <span>
        {{ loading ? 'Saving...' : 'Save' }}
      </span>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import Listbox from 'primevue/listbox';
import { useRouter } from 'vue-router';
import { useQueueCall } from "@/hooks/useQueueCall.js";

const data = ref([]);
const selectedItem = ref(null);
const loading = ref(false);
const router = useRouter();

const {
    changeCounter
} = useQueueCall();

// Fetch data and assign unique id
async function getData() {
  const res = await app.getDocList("Queue Counter", {
    fields: ["counter_name"],
    orderBy: { field: "modified", order: "asc" }
  });

  data.value = res.data.map((item, index) => ({
    id: index,                 // unique id for Listbox
    counter_name: item.counter_name
  }));
}

async function saveSelection() {
  if (!selectedItem.value) {
    alert("Please select an item first!");
    return;
  }

  const isConfirm = await app.utils.Confirm("Confirm","Are you sure you want to save this?");
  if (!isConfirm) return;

  loading.value = true;

   changeCounter(selectedItem.value.counter_name);

  setTimeout(() =>  {
    localStorage.setItem("counter", selectedItem.value.counter_name); // save as 'counter'
    loading.value = false;
    router.push('/queue-call');
  }, 1000);
}

// Load previously saved selection
function loadSelection() {
  const saved = localStorage.getItem("counter"); // read from 'counter'
  if (saved) {
    const found = data.value.find(item => item.counter_name === saved);
    if (found) selectedItem.value = found;
  }
}

onMounted(() => {
  getData().then(() => loadSelection());
});
</script>

<style scoped>
.fix-container {
  max-width: 700px;
  width: 100%;
  margin: 30px auto 0 auto;
  background-color: white;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  position: relative;
}

button {
  cursor: pointer;
  border: none;
  border-radius: 5px;
}

.text {
  font-size: 18px;
}
</style>
