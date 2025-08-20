<template>
	<div class="h-full"  >
        <template v-if="currentServeQueue?.name">
        <div class="">
            <div>
                <h1 class="text-3xl">
                    លេខកំពុងបម្រើ <br />
                    Current Serving Number
                </h1>
            </div>
            <div class="border-3 border-orange-400 border-round" style="margin:20px">
                <h1 style="color: red" class="text-8xl">
                    {{ currentServeQueue?.name.split("-")[currentServeQueue?.name.split("-").length - 1] }}
                </h1>
            </div>
        </div>
        <div class="my-4">
		    <div>
                <h2>Status: </h2>
                <h1 class="text-6xl text-blue-700">{{ currentServeQueue?.status }}</h1>
            </div>
		    <div>
                <h2>Serving Time:</h2>
                <h1 class="text-6xl">
                    <ComDurationTimer
                        :start="currentServeQueue?.served_start_date"
                        v-if="currentServeQueue?.served_start_date"
                        :stop="currentServeQueue.status=='Closed'"
                    />
                </h1>
            </div>
        </div>
        </template>
        <template v-else>
            មិនមានលេខរង់ចាំសម្រាប់បន្ទប់អ្នកទៀតទេ។
        </template>
	</div>
</template>
<script setup>
import { useQueueCall } from "@/hooks/useQueueCall.js";
import ComDurationTimer from "@/components/ComDurationTimer.vue";
const { currentServeQueue} = useQueueCall();
</script>
