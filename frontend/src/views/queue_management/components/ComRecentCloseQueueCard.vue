<template> 
    <Card class="mb-2 recent-close-queue">
        <template #content>
            <div class="text-5xl">{{ data.name.split("-")[data.name.split("-").length-1] }}</div>
            <div class="text-blue-700">{{ dayjs(data.served_start_date).format("HH:mm") }} ដល់ {{ dayjs(data.served_end_date).format("HH:mm") }}</div>
        
            <div class="text-red-700">
                Duration:
                <ComDuration :startTime="data.served_start_date" :endTime="data.served_end_date"/>
            </div>
            <ComRecentCloseQueueBtnList :data="data"/>
        </template>            
    </Card> 
</template>
<script setup>
import dayjs from 'dayjs';
import Card from 'primevue/card';
import ComDuration from "@/components/ComDuration.vue"
import ComRecentCloseQueueBtnList from "@/views/queue_management/components/ComRecentCloseQueueBtnList.vue"

const props = defineProps({
    data:Object
})
</script>
<style>
    .recent-close-queue .p-card-body {
        padding: 0;
        padding-bottom: 10px;
    }
</style>