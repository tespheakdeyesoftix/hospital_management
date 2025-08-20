<template>
	<div>
		<Button>Hello</Button>
<button @click="ping">Ping</button>
	<button @click="sendHello">Send Hello</button>
	<button @click="onPrintMe">Print Me</button>
	</div>
	
</template>
<script setup>

import Button from 'primevue/button';

import { inject } from 'vue';
import { FrappeApp } from 'frappe-js-sdk';
 
const socket = inject("$socket");

// Send a "hello" event to the server
function sendHello() {
  socket.emit("send_data", { name: "Pheakdey" });
}

function onPrintMe(){
	app.printing.onPrint({
		doctype:"Queue Number",
		docname:"QUE25-08-13-001",
		printer_name:"Cashier Printer",
		template:"Queue Counter Template",
		copy:1
	})
}



const frappe = new FrappeApp();
	async function ping(){
		
		const utterance = new SpeechSynthesisUtterance("លេខរៀងទី១");
utterance.lang = "km-KH"; // Khmer language code
speechSynthesis.speak(utterance);

	}
</script>