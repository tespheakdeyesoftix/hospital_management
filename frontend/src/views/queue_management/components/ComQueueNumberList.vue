
<template>
    <div >

<table class="queue-table">
          <thead>
  <tr>
    <th :style="{ fontSize: effectiveHeaderFontSize + 'px' }">លេខរៀង</th>
    <th :style="{ fontSize: effectiveHeaderFontSize + 'px' }">បញ្ជរ</th>
    <th :style="{ fontSize: effectiveHeaderFontSize + 'px' }">រយៈពេល</th>
  </tr>
</thead>
          <tbody>
            <tr  v-for="item in visibleData" :key="item.id" :class="item.status"
            >
              <td class="queue-number-cell" :style="{ fontSize: effectiveFontSize  + 'px' }">{{ item.name.split('-')[item.name.split('-').length-1] }}</td>
              <td class="counter-cell" :style="{ fontSize: effectiveFontSize  + 'px' }">{{ item.call_counter || ""  }}</td>
               <td class="counter-cell" :style="{ fontSize: effectiveTimeFontSize + 'px' }">
                <ComDurationTimer :hideSecond="true" :start="item.status=='Serving'?item.served_start_date:item.creation"/>  
              </td>
            </tr>
          </tbody>
        </table>
    </div>
</template>
<script setup>
import { computed } from "vue"
import ComDurationTimer from "@/components/ComDurationTimer.vue"
    const props = defineProps({
        data:Object,
        fontSize: {
        type: Number,
        default: 100  
        },
        headerFontSize: {
        type: Number,
        default: 42
        },
        timeFontSize: {
        type: Number,
        default: 20
        },
         totalTicketShow: {
    type: Number,
    default: 0     
  },
  showSlideshow: { type: [Number, Boolean], default: 0 }
        
    })

    const effectiveFontSize = computed(() => {
  return props.fontSize && props.fontSize > 0 
    ? props.fontSize 
    : 100
})
 const effectiveTimeFontSize = computed(() => {
  return props.timeFontSize && props.timeFontSize > 0 
    ? props.timeFontSize 
    : 50
})
    const effectiveHeaderFontSize = computed(() => {
  return props.headerFontSize && props.headerFontSize > 0 
    ? props.headerFontSize 
    : 42
})
// row limit logic
const visibleData = computed(() => {
  let limit = props.totalTicketShow

  // 👇 if slideshow is disabled (0), show 1 extra row
  if (!props.showSlideshow && limit > 0) {
    limit += 1
  }

  if (limit > 0) {
    return props.data.slice(0, limit)
  }
  return props.data
})
</script>

<style scoped>
.Call td {
  animation: blinkColor 1s infinite;
}
.Serving td {
  color:blue;
}


@keyframes blinkColor {
  0% { color: red; }
  50% { color: rgb(51, 255, 0); }
  100% { color: red; }
}
.queue-display-container {
  min-height: 100vh; 
  font-family: 'Inter', sans-serif;
}
        
 
.queue-table {
  width: 100%;
  border-collapse: collapse;
   border-top-left-radius: 10px;
}
.queue-table thead th:first-child {
  border-top-left-radius: 10px;     
}
.queue-table thead th:last-child {
  
  border-top-right-radius: 10px;   
}
.queue-table th {
  position: sticky;
  background-color: #3b82f6;
  color: white;
  padding: 1rem;
  z-index: 10;
  top: 0;
  font-size: 42px;
}
.queue-table td {
  padding: 1rem;
  text-align: center;
  border-bottom: 1px solid #e5e7eb; 
  font-weight: 600;
  font-size: 100px;
}
.current-queue {
  background: #e0e7ff;
  border-left: 4px solid #3b82f6;
}
    
.indicator.active {
  background: linear-gradient(135deg, #3b82f6, #9333ea);
}
 
</style>
