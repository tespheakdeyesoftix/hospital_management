<template>
    <div>
        <Button label="ហៅឡើងវិញ" @click="onCall" rounded size="small"/>

    </div>
</template>
<script setup>
    import Button from 'primevue/button';
    const props = defineProps({
        data:Object
    })


import {useQueueCall} from "@/hooks/useQueueCall.js"
import { inject } from 'vue';
 const socket = inject("$socket");

const {
    currentServeQueue,
    saveReCallQueueNumber
} = useQueueCall()


async function onCall(){
    if (currentServeQueue.value ){
        if(currentServeQueue.value.status =='Call' || currentServeQueue.value.status == "Serving") {
             window.toast.add({ severity: 'warn', summary: '',detail: "សូមបិទការបម្រើអតិថិជនបច្ចុប្បន្នជាមុនសិន។",  life: 3000 });
             return;
        }
    }
    const confirm = await app.utils.onConfirm({message:"តើអ្នកប្រាកដថាចង់ហៅលេខរៀងនេះឡើងវិញមែនទេ?"});
    if (!confirm ) return;
    currentServeQueue.value = props.data;
  const res = await saveReCallQueueNumber()
  if(res.data){
    socket.emit("send_data", { action: "refresh_queue_data","play_sound":true });

  }
}

</script>
