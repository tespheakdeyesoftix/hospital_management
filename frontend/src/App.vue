<template>
	<div>
		 
		<router-view />
		  <Toast />
		  <ConfirmDialog/>
		  <DynamicDialog/>
	</div>
</template>


<script setup>
 import { useToast } from "primevue/usetoast";
 import DynamicDialog from 'primevue/dynamicdialog';
import Toast from 'primevue/toast';

import ConfirmDialog from 'primevue/confirmdialog';
import { useConfirm } from "primevue/useconfirm";
import { useDialog } from 'primevue/usedialog'
const confirm = useConfirm();
 
window.confirm = confirm;
const toast = useToast();
window.toast = toast ;

const dialog = useDialog()
window.dialog = dialog;
 
 
 
</script>
