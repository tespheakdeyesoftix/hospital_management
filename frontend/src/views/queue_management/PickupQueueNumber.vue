<template>
  <div class="div">
    <div style="display: flex; align-items: center;">
      <!-- logo -->
      <div>
        <img v-if="setting?.logo" :src="setting?.logo" width="150" height="150" />
      </div>
      <!-- welcome text -->
      <div style=" line-height: 15px;">
        <h2 style="font-family: 'Moul';">{{ setting?.hospital_name_kh}}</h2>
        <h2>{{ setting?.hospital_name }}</h2>
      </div>
      <!-- time section on the far right -->

       <div class="clock-section" style="margin-left: auto;">
    <ComDataAndTime />
  </div>
    </div>
    <div class="container">
      <!-- Current Numbering  -->
      <div class="card">
        <div>
        <h1 style="margin: 10px">លេខរៀងបច្ចុប្បន្ន</h1>
         <h1 style="margin: 10px;">Current Numbering</h1>
        <h1 class="formattedQueueData">{{ formattedQueueData }}</h1>
        </div>
       <!-- button Click -->
         <button class="btnsent" :disabled="loading" @click="createNewQueue">

			<template v-if="loading">
				<div class="loading-content">
					<span class="spinner"></span>
					<span class="loading-text" style="font-family: 'NotoSerifKhmer';">កំពុងដំណើរការ...</span>
				</div>

			</template>

			<template v-else>
				<p class="m-0 pt-2 pb-1 text-lg" style="font-family: 'NotoSerifKhmer';">យកលេខរៀងរបស់អ្នក</p>
        		<p class="m-0 p-2 text-lg">Take Your Numbering</p>
			</template>
      </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount,inject } from "vue";
import ComDataAndTime from "@/views/queue_management/components/ComDataAndTime.vue"


const loading = ref(false);

const socket = inject("$socket");
const queue_type = ref()
const currentTime = ref("");
const currentDay = ref("");
const queueData = ref(""); // Start from 1
const setting =ref( app.setting?.queue_setting);


// Function to convert number to Khmer digits using Unicode
function toKhmerNumber(num) {
  const number =  queueData.value.split("-")
  return number[number.length-1]
}

// Computed property to display queueData in Khmer digits
const formattedQueueData = computed(() => toKhmerNumber(queueData.value));

function updateTime() {
  const now = new Date();
  currentDay.value = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Phnom_Penh"
  });
  currentTime.value = now.toLocaleTimeString("en-US", {
    timeZone: "Asia/Phnom_Penh",
    hour12: true
  });
}

let timer;

async function getNextCounter(){
  const res = await app.getApi("utils.get_preview_counter_number",{queue_type:queue_type.value?.name})
  if(res.data){
    queueData.value = res.data

  }
}


async function createNewQueue(){

if (loading.value) return;

  loading.value = true;

  try{
	const res =await app.createDoc("Queue Number",{

    naming_series:queue_type.value.series_number,
    queue_type:queue_type.value.name,
    display_screens:queue_type.value.display_screens.map(x=> {
  return {display_screen:x.display_screen}
})
  })
  if(res.data){
    await app.printing.onPrint({
      doctype:"Queue Number",

      docname: res.data.name,
      printer_name:"Cashier Printer",
      template:"Queue Counter Template",
      copy:1
    })

    await getNextCounter()

    socket.emit("send_data", { action: "refresh_queue_data" });
  }
  }catch(e){
	// console.log(e)
  }finally{
	loading.value = false
  }

}
onMounted(async () => {
  updateTime();
  timer = setInterval(updateTime, 1000);
  const res =  await app.getDoc("Queue Type","General Queue")
  queue_type.value = res.data;
  await getNextCounter()

});

onBeforeUnmount(() => {
  clearInterval(timer);
});
</script>

<style scoped>
.container {
  min-height: calc(100vh - 200px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.clock-section {
  text-align: right;
  margin-right: 20px;
}
.card {
  background-color: #0029B1;
  height: 450px;
  width: 60%;
  border-radius: 10px;
  padding: 10px;
  text-align: center;
  color: white;
  box-shadow: 5px 5px 12px rgba(0, 0, 0, 0.5);

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.formattedQueueData{
  font-size: 50px;
  color: red;
  font-family: Khmer OS Siemreap;
  border: 1px solid white;
  display: inline-block;
  padding: 10px;
  border-radius: 10px;
}
.btnsent {
  background-color: #00B4D8;
  opacity: 90%;
  font-size: 10px;
  width: 60%;
  height: 80px;
  margin-bottom: 10px;
  border-radius: 10px;
  border: none;
  color: white;
  cursor: pointer;
  box-shadow: 2px 2px 6px rgba(0, 0, 0, 0.4);

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.btnsent:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.loading-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.spinner {
  width: 20px;
  height: 20px;
  min-width: 20px;
  min-height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  flex-shrink: 0;
}

.loading-text {
  font-size: 18px;
  font-weight: bold;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
