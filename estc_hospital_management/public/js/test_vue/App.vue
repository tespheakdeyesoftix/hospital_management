<script setup>
import { ref } from "vue";
 
function Test(){
  frappe.msgprint("hello world")
}
const dynamicMessage = ref("Hello from App.vue");
</script>
<template>
  <div>
	<h3>{{ dynamicMessage }}</h3>
    <h4>Hello world</h4>
 
</div>
</template>