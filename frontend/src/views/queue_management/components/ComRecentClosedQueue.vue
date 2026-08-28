<template>
<div class="text-center h-full border-round p-3"
          style="box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;">
    <h2>លេខរៀងបានទទួលសេវាកម្ម</h2>
    <div style="height:calc(-117px + 100vh);" class="overflow-y-auto">
        <ComRecentCloseQueueCard v-for="(d,index) in recentCloseQueueNumbers" :key="index" :data="d"/>
    </div>
</div>
</template>
<script setup>
import { useQueueCall } from "@/hooks/useQueueCall.js";
import { computed, inject, onMounted, ref } from "vue";

import ComRecentCloseQueueCard from '@/views/queue_management/components/ComRecentCloseQueueCard.vue';


const socket = inject("$socket");

const {
	 recentCloseQueueNumbers,
     getRecentCloseQueueList
} = useQueueCall();


onMounted(async ()=>{
await getRecentCloseQueueList()
})

</script>
