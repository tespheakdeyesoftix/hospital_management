<template>
  <div>
    
    <template v-if="hideSecond">{{ duration.split(":")[0] }}:{{ duration.split(":")[1] }} </template>
    <template v-else>{{ duration }} </template>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'

// Props — pass your start date from parent
const props = defineProps({
  start: {
    type: String,
    required: true
  },
  hideSecond:Boolean,
  stop:Boolean
})

watch(
  () => props.stop,    
  (newVal, oldVal) => {
    if (newVal !== oldVal) {
      if (newVal) {
        if (timerId) clearInterval(timerId)
      }
    }
  }
)
const duration = ref('00:00:00')
let timerId = null

const updateDuration = () => {
  const startTime = new Date(props.start)
  const now = new Date()
  const diff = Math.floor((now - startTime) / 1000) // seconds difference

  const hours = String(Math.floor(diff / 3600)).padStart(2, '0')
  const minutes = String(Math.floor((diff % 3600) / 60)).padStart(2, '0')
  const seconds = String(diff % 60).padStart(2, '0')

  duration.value = `${hours}:${minutes}:${seconds}`
}

onMounted(() => {
  updateDuration() // initial call
  if(!props.stop){
timerId = setInterval(updateDuration, 1000)
  }
  
})

onUnmounted(() => {
  if (timerId) clearInterval(timerId)
})
</script>
