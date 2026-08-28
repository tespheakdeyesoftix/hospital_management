import { ref } from "vue";
import dayjs from "dayjs"
const queueData = ref([])
const currentServeQueue = ref()
const queueTypes = ref()
const counter = ref(localStorage.getItem("counter") || "01")

const recentCloseQueueNumbers = ref([])
const queueDataSummary = ref({})

export function useQueueCall() {
    async function getQueueData(){
        const res = await app.getApi("utils.get_counter_queues",{
            counter:counter.value
        })
        if(res.data){
            queueData.value = res.data
        }
    }

	function changeCounter(newCounter) {
		counter.value = newCounter;
		localStorage.setItem("counter", newCounter);

		// Clear old queue data
		currentServeQueue.value = undefined;
		queueData.value = [];
		recentCloseQueueNumbers.value = [];
		queueDataSummary.value = {};
	}



    async function saveCallQueueNumber(){
        const res = await app.getApi("utils.save_queue_call",{queue_name: currentServeQueue.value.name,counter:counter.value});
        if(res.data){
            currentServeQueue.value = res.data
        }
        return res
    }

    async function saveReCallQueueNumber(){
        const res = await app.getApi("utils.save_queue_recall",{queue_name: currentServeQueue.value.name});
        if(res.data){
            currentServeQueue.value = res.data
            const index = recentCloseQueueNumbers.value.findIndex(x=>x.name == currentServeQueue.value.name);
            recentCloseQueueNumbers.value.splice(0,index);
            getTicketSummary();
        }
        return res
    }

    async function saveServeQueueNumber(){
        const res = await app.getApi("utils.save_serve_queue",{queue_name: currentServeQueue.value.name});
         if(res.data){
            currentServeQueue.value = res.data
        }
        return res
    }

    async function saveCloseQueueNumber(){
        const res = await app.getApi("utils.save_close_queue",{queue_name: currentServeQueue.value.name});
         if(res.data){
            currentServeQueue.value = res.data
            getRecentCloseQueueList();
            getTicketSummary();
        }
        return res
    }

    async function saveCancellCall(){
        const res = await app.getApi("utils.save_cancell_queue_call",{queue_name: currentServeQueue.value.name});
         if(res.data){
            currentServeQueue.value = res.data
        }
        return res
    }

    async function getNextQueue(){
        const res = await app.getApi("utils.get_next_queue",{current_queue_name: currentServeQueue.value?.name,counter:counter.value});
         if(res.data){
            currentServeQueue.value = res.data
        }
        return res
    }

    async function getBackQueue(){
        const res = await app.getApi("utils.get_back_queue",{current_queue_name: currentServeQueue.value?.name,counter:counter.value});
         if(res.data){
            currentServeQueue.value = res.data
        }
        return res
    }

    async function getRecentCloseQueueList(){
        const res = await app.getDocList("Queue Number",{
                fields:["name","call_counter","status","served_by","served_start_date","served_end_date"],
                filters:[
                ["call_counter","=",counter.value],
                ["status","=","Closed"],
                ["posting_date","=", dayjs().format("YYYY-MM-DD")]
            ]
,
    limit: 20,
    orderBy: {
      field: '`tabQueue Number`.modified',
      order: 'desc',
    },
  })
  if(res.data){
    recentCloseQueueNumbers.value = res.data;
  }
    }


    async function getTicketSummary(){
    const res = await app.getApi("utils.get_ticket_summary_by_counter",{counter:counter.value})
    if(res.data){
        queueDataSummary.value = res.data;
    }
}



  return {
	counter,
    queueData,
	changeCounter,
    currentServeQueue,
    queueTypes,
    recentCloseQueueNumbers,
    queueDataSummary,
    getTicketSummary,
    getQueueData,
    saveCallQueueNumber,
    saveReCallQueueNumber,
    saveServeQueueNumber,
    saveCloseQueueNumber,
    saveCancellCall,
    getNextQueue,
    getBackQueue,
    getRecentCloseQueueList

};
}
