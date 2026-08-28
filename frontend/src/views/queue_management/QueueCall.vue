<template>
  <div>
	<div v-if="isMobile">
		<div class="p-2">
			<Button @click="onChangeCounter">ផ្លាស់ប្តូរបញ្ជរ</Button>
		</div>

		<ComCurrentServeQueue />
		<div class="p-3">
			<ComQueueActionButton />
		</div>
		<div style="height: 200px; overflow: hidden;" class="grid bg-blue-700 border-round-bottom text-white flex align-items-center py-2">
            <div class="col text-xl text-center">អ្នករង់ចាំសរុប <div class="text-6xl text-center">{{ queueDataSummary.total_tickets }}</div></div>
            <div class="col text-xl text-center">ទទួលសេវាកម្មសរុប <div class="text-6xl text-center">{{ queueDataSummary.total_served }}</div></div>
        </div>
		<ComRecentClosedQueue />
	</div>

    <div v-else class="grid container" style="height:calc(100vh - 0px); overflow: hidden;">
      <div class="col-5 pb-0 h-full">
        <div
          class="text-center h-full flex flex-column justify-content-between border-round"
          style="box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px; position: relative;">

 		<div style="text-align: left;" class="p-2">
			<Button @click="onChangeCounter" class="px-4 py-2 " label="ផ្លាស់ប្តូរបញ្ជរ"></Button>
		</div>

          <ComCurrentServeQueue />

          <div style="position: absolute; width: 100%; bottom: 0;left:16px; height: 170px; overflow: hidden;" class="grid bg-blue-700 -mx-3 -mb-3 border-round-bottom text-white flex align-items-center py-2">
            <div class="col text-3xl">អ្នករង់ចាំសរុប <div class="text-6xl">{{ queueDataSummary.total_tickets || 0}}</div></div>
            <div class="col text-3xl">បានទទួលសេវាកម្មសរុប <div class="text-6xl">{{ queueDataSummary.total_served || 0}}</div></div>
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
import {  inject, onMounted, ref,onUnmounted } from "vue";
import Button from "primevue/button";
import { useRouter } from 'vue-router';
const router = useRouter();

const socket = inject("$socket");

const isMobile = ref(false);

// const checkScreen = () => { isMobile.value = window.innerWidth <= 768; };
const checkScreen = () => { isMobile.value = window.innerWidth <= 578; };

const {
	 counter,
    currentServeQueue,
 getNextQueue,
 queueDataSummary,
 getTicketSummary,
  getRecentCloseQueueList
} = useQueueCall();

function onChangeCounter(){
	router.push('/select-counter')
}

async function reloadCounterData() {
    // Clear old current queue
    currentServeQueue.value = undefined;

    // Load data for new counter
    await getTicketSummary();
    await getRecentCloseQueueList();
}

onMounted(async () => {
	checkScreen();
	window.addEventListener("resize", checkScreen);

	await getNextQueue()
  	// getTicketSummary();
});

onUnmounted(() => { window.removeEventListener("resize", checkScreen); });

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

