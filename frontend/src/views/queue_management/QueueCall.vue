<template>
  <div>
    <div class="grid container" style="height:calc(100vh - 0px); overflow: hidden;">		
      <div class="col-5 pb-0 h-full">
        <div 
          class="text-center h-full flex flex-column justify-content-between border-round" 
          style="box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px; position: relative;">
          <ComCurrentServeQueue />
          <div style="position: absolute; width: 100%; bottom: 0;left:16px; height: 200px; overflow: hidden;" class="grid bg-blue-700 -mx-3 -mb-3 border-round-bottom text-white flex align-items-center py-2">
            <div class="col text-3xl">Total Queue: <div class="text-6xl">{{ queueDataSummary.total_tickets }}</div></div>
            <div class="col text-3xl">Total Serve: <div class="text-6xl">{{ queueDataSummary.total_served }}</div></div>
          </div>
        </div>
      </div>
      <div class="col-4 pb-0">
        <ComQueueActionButton />
      </div>
      <div class="col-3 pb-0">
        <ComRecentClosedQueue />
      </div>
    </div>
  </div>
</template>

<script setup>
import ComCurrentServeQueue from "@/views/queue_management/components/ComCurrentServeQueue.vue";
import ComQueueActionButton from "@/views/queue_management/components/ComQueueActionButton.vue";
import ComRecentClosedQueue from "@/views/queue_management/components/ComRecentClosedQueue.vue";
import { useQueueCall } from "@/hooks/useQueueCall.js";
import {  inject, onMounted, ref } from "vue";


const socket = inject("$socket");

const {
 getNextQueue,
 queueDataSummary,
 getTicketSummary
} = useQueueCall();

onMounted(async () => {
	await getNextQueue()
  getTicketSummary();
});
</script>
<style>
body{
  margin:0px;
}
</style>

<style scoped>
*{
  margin:0px;
}
</style>
 
 