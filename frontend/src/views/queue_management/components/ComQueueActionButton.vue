<template>
    <div class="flex flex-column gap-2 queue-btn">
      <Button :disabled="!canNext" @click="onNext">Next</Button>
      <Button :disabled="!canBack"   @click="onBack">Back</Button>
      <Button :disabled="!canCall"   @click="onCall">Call</Button>
      <Button :disabled="!canCancellCall" @click="onCancellCall">Cancel Call</Button>
      <Button :disabled="!canTransfer" @click="onTransfer">Transfer</Button>
      <Button :disabled="!canServe"  @click="onServe">Serve</Button>
      <Button :disabled="!canClose"  @click="onClose">Close</Button>
    </div>
</template>

<script setup>

import {useQueueCall} from "@/hooks/useQueueCall.js"
import ComTransferQueueNumber from "@/views/queue_management/components/ComTransferQueueNumber.vue"
import { computed, inject, onMounted, ref } from 'vue'
import Button from 'primevue/button';
 const socket = inject("$socket");
 
const {
    currentServeQueue,
    saveCallQueueNumber,
    saveServeQueueNumber,
    saveCloseQueueNumber,
    saveCancellCall,
    getNextQueue,
    getBackQueue,
    getCloseQueueList
    
} = useQueueCall()

const canNext = computed(()=>{
  if (!currentServeQueue?.value) return true;
  if (currentServeQueue?.value?.status == "Pending") return true;
  if (currentServeQueue?.value?.status == "Call") return false;
  if (currentServeQueue?.value?.status == "Serving") return false;
  if (currentServeQueue?.value?.status == "Closed") return true;

})

const canBack = computed(()=>{
  if (!currentServeQueue?.value) return true;
  if (currentServeQueue?.value?.status == "Pending") return true;
  if (currentServeQueue?.value?.status == "Call") return false;
  if (currentServeQueue?.value?.status == "Serving") return false;
  if (currentServeQueue?.value?.status == "Closed") return true;

})

const canTransfer = computed(()=>{
  
  if (currentServeQueue?.value?.status == "Serving") return true;
  return false;
  

})
const canCall = computed(()=>{
  if (!currentServeQueue.value) return false
  if (currentServeQueue.value.status == 'Pending' || currentServeQueue.value.status == 'Call') return true;
})
const canCancellCall = computed(()=>{
  if (!currentServeQueue.value) return false
  if (currentServeQueue.value.status == 'Call') return true;
})
const canServe = computed(()=>{
  if (!currentServeQueue.value) return false
  if (currentServeQueue.value.status == 'Call') return true;
})
const canClose = computed(()=>{
  if (!currentServeQueue.value) return false
  if (currentServeQueue.value.status == 'Serving') return true;
})


async function onNext(){
  const res = await getNextQueue()
}

async function onBack(){
 await getBackQueue()
}

async function onCall(){
  if(!currentServeQueue.value) return 
  const res = await saveCallQueueNumber()
  if(res.data){
    socket.emit("send_data", { action: "refresh_queue_data","play_sound":true });

  }
}

async function onCancellCall(){
  if(!currentServeQueue.value) return 
  const res = await saveCancellCall()
  if(res.data){
    socket.emit("send_data", { action: "refresh_queue_data" });
  }
}


async function onServe(){
  if(!currentServeQueue.value) return 
  const res = await saveServeQueueNumber()
  if(res.data){
    socket.emit("send_data", { action: "refresh_queue_data" });
  }
}

async function onClose(){
  if(!currentServeQueue.value) return 
  const isConfirm = await app.utils.onConfirm({message:"Are you sure you want to close this ticket?",header:"Close Ticket"});
  if(!isConfirm) return
  const res = await saveCloseQueueNumber()

  if(res.data){
    socket.emit("send_data", { action: "refresh_queue_data" });
      getCloseQueueList()
  }
}


async function onTransfer(){
  const result =await app.utils.openDialog(ComTransferQueueNumber,
    {header: 'ប្តូរទៅកន្លែងផ្សេង',
      style: { width: '35vw' },
      breakpoints: { '960px': '75vw', '640px': '90vw' },
      },
      {queue_number:currentServeQueue.value.name}
  )
  if(result){
    currentServeQueue.value = {}
    socket.emit("send_data", { action: "refresh_queue_data","play_sound":true });
  }

}
</script>
<style>
  .queue-btn button {
    height: 13vh;
  } 
</style>
