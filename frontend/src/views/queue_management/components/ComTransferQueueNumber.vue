<template>

  <div class="grid">
    <div class="col-12">
<Listbox 
        v-model="selectCounter" 
        :options="counters" 
        optionLabel="name" 
        checkmark 
        :highlightOnSelect="false" 
        class="w-full md:w-56" 
    />
  </div>
  <div class="col-12">
 <Button 
        label="Transfer" 
        severity="success" 
        class="w-full md:w-56" 
        @click="onTransfer"
    />
    </div>
    </div>
   
 
</template>
<script setup>
import { inject, onMounted, ref } from 'vue';
import Listbox from 'primevue/listbox';
import Button from 'primevue/button';

const counters = ref([])
const selectCounter = ref()
const dialogRef = inject("dialogRef");
async function onTransfer(){
    const res = await app.getApi("utils.transfer_queue_number",{
        queue_number:dialogRef.value.data.queue_number,
        new_counter : selectCounter.value.name
    })
    if(res.data){
dialogRef.value.close(true);
    }
    
}
onMounted(async ()=>{
    const res = await app.getDocList("Queue Counter",{
        filters:[["name","!=",localStorage.getItem("counter")]]
    });
    if(res.data){
        counters.value = res.data;
    }

})
</script>