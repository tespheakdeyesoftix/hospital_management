<template>
    <div>
        Queue page
        <button @click="StopMe">Stop me</button>
    </div>
</template>
<script setup>
import { inject } from 'vue';
const socket = inject("$socket");
  socket.on("receive_data", (data) => {
    console.log("Server says:", data);
  });


  function StopMe(){
    socket.off("receive_data")
  }


</script>