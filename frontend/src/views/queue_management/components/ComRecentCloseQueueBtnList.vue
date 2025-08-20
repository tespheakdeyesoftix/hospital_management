<template>
    <div>
        <Button label="Recall" @click="onCall" rounded size="small"/>
     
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
             window.toast.add({ severity: 'warn', summary: '',detail: "Please close current serve client first.",  life: 3000 });
             return;
        }
    }
    const confirm = await app.utils.onConfirm({message:"Are you sure you want to recall this queue number?"});
    if (!confirm ) return;
    currentServeQueue.value = props.data;
  const res = await saveReCallQueueNumber()
  if(res.data){
    socket.emit("send_data", { action: "refresh_queue_data","play_sound":true });

  }
}

</script>