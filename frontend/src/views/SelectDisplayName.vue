<template> 
  <div class="fix-container">     
    <!-- Heading -->
    <div class="mb-6">
  <h2 class="text-center m-0 text-4xl">
    Select a display name to continue.
  </h2>
</div>

    <!-- Listbox -->
    <Listbox 
      v-model="selectedItem" 
      :options="data" 
      option-label="display_name" 
      dataKey="id" 
      class="w-full"
    >
      <template #item="slotProps">
        <span class="text">{{ slotProps.option.display_name }}</span>
      </template>
    </Listbox>

    <!-- Save button under Listbox -->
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

const data = ref([]);
const selectedItem = ref(null); 
const loading = ref(false);
const router = useRouter();

async function getData() {
  const res = await app.getDocList("Display Screen", {
    fields: ["display_name"],  
    orderBy: { field: "modified", order: "asc" }
  });
   
  data.value = res.data
    .sort((a, b) => a.display_name.localeCompare(b.display_name))
    .map((item, index) => ({ ...item, id: index + 1 }));
}

async function saveSelection() {
  if (!selectedItem.value) {
    alert("Please select an item first!");
    return;
  }

  const isConfirm = await app.utils.Confirm("Confirm","Are you sure you want to save this?");
  if (!isConfirm) return;

  loading.value = true;

  setTimeout(() => {
    localStorage.setItem("display_name", selectedItem.value.display_name);
    loading.value = false;
    router.push('/public-queue');
  }, 1000);
}

function loadSelection() {
  const saved = localStorage.getItem("display_name");
  if (saved) {
    // Find object in data array that matches saved value
    const found = data.value.find(item => item.display_name === saved);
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
