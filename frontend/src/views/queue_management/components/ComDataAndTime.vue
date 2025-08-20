<template>
    <div>
         <div class="time">{{ currentTime }}</div>
        <div class="date">{{ currentDate }}</div>
    </div>
</template>
<script setup>
import {ref , onMounted, onUnmounted, computed} from 'vue'
import dayjs from "dayjs"
const currentTime = ref('')
const currentDate = ref('')


let timeInterval, queueInterval, imageInterval

const updateTime = () => {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('en-US', {  timeZone: "Asia/Phnom_Penh",hour12: true })
  currentDate.value = window.t(dayjs().format("dddd")) + ", " +  window.t(dayjs().format("MMMM")) + " " + dayjs().format("D, YYYY")
   
} 
  onMounted(() => {
  updateTime()
  timeInterval = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  clearInterval(timeInterval)
  clearInterval(queueInterval)
  
})
</script>

<style scoped>
.time {
  font-size: 1.875rem;
  font-weight: 700;
  font-family: monospace;
}
.date {
  font-size: 0.875rem;
  color: #6b7280;
}
</style>