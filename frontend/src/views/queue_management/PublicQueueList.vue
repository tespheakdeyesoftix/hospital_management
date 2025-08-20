<template>
  <div class="queue-display-container" @click="paySound"> 
<!-- {{ display }} -->
    <header class="header">
      <div class="logo-section">

        <div>
          <img 
            :src="setting?.logo" 
            :width="(display?.custom_width_logo > 0) ? display.custom_width_logo + 'px' : '150px'" 
            :height="(display?.custom_height_logo > 0) ? display.custom_height_logo + 'px' : '150px'" 
          >
        </div>


        <div style="line-height: 15px;">
          <h2 
            :style="{
              fontFamily: 'Khmer OS Moul Light', 
              fontWeight: 100, 
              fontSize: (display?.custom_name_hospital_font_size && display.custom_name_hospital_font_size > 0) 
                        ? display.custom_name_hospital_font_size + 'px' 
                        : '25px'
            }"
          >
            {{ setting?.hospital_name_kh }}
          </h2>
          <h2 
            :style="{
              fontSize: (display?.custom_name_hospital_font_size && display.custom_name_hospital_font_size > 0) 
                        ? display.custom_name_hospital_font_size + 'px' 
                        : '25px'
            }"
          >
            {{ setting?.hospital_name }}
          </h2>
        </div>
      </div>

      <div class="displayName cursor-pointer text-gray-500" @click="goToSelectDisplayName">
        {{ display_name }}
      </div>
      <div class="clock-section">
        <ComDataAndTime/>
      </div>
    </header> 
  <main 
  class="main-content p-grid p-nogutter"
  :style="{
    height: 'calc(100vh - 210px)',
    display: 'grid',
    gridTemplateColumns: display?.show_slideshow ? '40% 60%' : '50% 50%',
    gap: '2rem',
    padding: '15px',
    marginRight: '30px'  
  }"
>
  <template v-if="display?.show_slideshow">
    <!-- Queue left + slideshow right -->
    <div class="queue-col-scroll">
      <ComQueueNumberList
        :data="queueData"
        :font-size="display?.ticket_font_size"
        :header-font-size="display?.custom_header_font_size"
        :time-font-size="display?.time_font_size"
        :total-ticket-show="display?.total_ticket_row_show"
        :show-slideshow="display?.show_slideshow"
      />
    </div>
    <div class="queue-col-scroll">
      <ComSlideShow />
    </div>
  </template>

  <template v-else>
    <!-- Split queue: col1 5 rows, col2 remaining with scroll -->
    <div class="queue-col-scroll">
      <ComQueueNumberList
        :data="queueData.slice(0, 5)"
        :font-size="display?.ticket_font_size"
        :header-font-size="display?.custom_header_font_size"
        :time-font-size="display?.time_font_size"
        :total-ticket-show="display?.total_ticket_row_show"
        :show-slideshow="display?.show_slideshow"
      />
    </div>
    <div class="queue-col-scroll">
      <ComQueueNumberList
        :data="queueData.slice(5)"
        :font-size="display?.ticket_font_size"
        :header-font-size="display?.custom_header_font_size"
        :time-font-size="display?.time_font_size"
        :total-ticket-show="display?.total_ticket_row_show"
        :show-slideshow="display?.show_slideshow"
      />
    </div>
  </template>
</main>

    <div class="sliding-text-container">
      <div class="sliding-text" v-html="setting?.scrolling_text"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, proxyRefs } from 'vue'
import { inject } from 'vue';
import ComQueueNumberList from '@/views/queue_management/components/ComQueueNumberList.vue';
import ComSlideShow from '@/components/ComSlideShow.vue';
import ComDataAndTime from "@/views/queue_management/components/ComDataAndTime.vue"
import queueSound from '@/assets/sound/queue.mp3';
import dayjs from "dayjs"
import { useRouter } from 'vue-router';

const router = useRouter();
const beepSound =new Audio(queueSound)
const socket = inject("$socket");
const displayName = ref("")
const setting =ref( app.setting?.queue_setting);
const queueData = ref([])
const display_name = localStorage.getItem('display_name');
const display = ref(null);
function goToSelectDisplayName() {
  router.push('/select-display-name');
}

function paySound(){
  beepSound.currentTime = 0
          beepSound.play()
}

socket.on("receive_data", async (arg) => {
 
    if(arg.action == "refresh_queue_data"){
      await getQueueData()
    }
    
    if(arg.play_sound==true){
      console.log("paly sond")
     
          paySound();
    }
});
 
let queueInterval

async function getQueueData(){
  const res = await app.getDocList("Queue Number",{
    fields:["name","call_counter","status","creation","served_start_date"],
    filters:[["Queue Type Display Screen","display_screen","=",displayName.value],
    ["status","in",["Call","Pending","Serving"]],
    ["posting_date","=", dayjs().format("YYYY-MM-DD")] 
  ]
,
    limit: 100,
    orderBy: {
      field: '`tabQueue Number`.creation',  
      order: 'asc',
    },
  })
 if (res.data){
  queueData.value = []
  queueData.value = queueData.value.concat(res.data.filter(x=>["Call","Serving"].includes(x.status)));
  queueData.value = queueData.value.concat(res.data.filter(x=>!["Call","Serving"].includes(x.status)));

 }
}



async function getChange(name) {
  if (!name) return;
  const res = await app.getDoc("Display Screen", name);
  display.value = res.data;
  console.log(display.value);
}

function splitQueueData(data) {
  const mid = Math.ceil(data.length / 2);
  return [data.slice(0, mid), data.slice(mid)];
}


onMounted(() => {
  displayName.value = localStorage.getItem("display_name");
  getQueueData()
  getChange(displayName.value);
  
})

onUnmounted(() => {
  clearInterval(queueInterval)
})
</script>
<style>
html,body{
  overflow: hidden!important;
  height: 100%;
  margin: 0;
  padding: 0;
}
</style>
<style scoped>
 
.queue-display-container {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden; /* hide internal scroll if any */
  margin-right: 50px;
  
}
.header {
  height: 150px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo-section {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.logo {
  width: 3rem;
  height: 3rem;
  background: linear-gradient(135deg, #3b82f6, #9333ea);
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
}
.title {
  font-size: 1.5rem;
  font-weight: 700;
}
.clock-section {
  text-align: right;
  margin-right: 20px;
}
 
.displayName {
  position: absolute;   /* make it respect top/right */
  top: 0;
  right: 0;
  margin-top: 10px;
  margin-right: 20px;   /* offset from right */
  font-size: 25px;
  font-weight: bold;
}
 .main-content {
  height: calc(100vh - 210px); 
  display: grid;
  grid-template-columns: 40% 60%;
  gap: 2rem;
  padding: 15px;
}
 
.queue-section {
  border-radius: 0.75rem;
  max-height: 100%; 
  overflow-y: auto; 
  background: #f9fafb; 
  height: calc(100vh - 240px);
}


.queue-section::-webkit-scrollbar {
  width: 8px;
  display: none; 
}
.queue-section::-webkit-scrollbar-thumb {
  background-color: rgba(107,114,128,0.5);
  border-radius: 4px;
}
.queue-section::-webkit-scrollbar-track {
  background: transparent;
}
.queue-table {
  width: 100%;
  border-collapse: collapse;

}
.queue-table th {
  background: linear-gradient(135deg, #3b82f6, #9333ea);
  color: white;
  padding: 1rem;
}
.queue-table td {
  padding: 1rem;
  text-align: center;
  border-bottom: 1px solid #e5e7eb;
  font-weight: 600;
}
.current-queue {
  background: #e0e7ff;
  border-left: 4px solid #3b82f6;
}
.image-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 30px;
}
.display-image {
  width: 100%;
  max-height: 70vh;
  object-fit: cover;
  border-radius: 0.5rem;
}
.image-indicators {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
}
 .queue-col-scroll {
  height: calc(100vh - 210px); 
    overflow-y: scroll;  
  scrollbar-width: none;   
  -ms-overflow-style: none;  
}
.queue-col-scroll::-webkit-scrollbar {
  display: none;        
}

.sliding-text-container {
  margin:0px;
  padding:0px;
  height: 60px;                 /* container height */
  background-color: #3b82f6;
  overflow: hidden;
  position: absolute;
  bottom: 0;     
  width: 100%;
}

.sliding-text {
  position: absolute;
  white-space: nowrap;
  color: #fff;
  font-weight: 600;
  font-size: 20px;
  top: 100%;
  transform: translateY(-50%);
  animation: slideText 30s linear infinite; /* slower: 30s instead of 15s */
  overflow: hidden;
}

@keyframes slideText {
  0% { left: 100%; }
  100% { left: -100%; }
}
</style>
