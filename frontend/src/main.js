import { createApp, reactive } from "vue";
import i18n from '../i18n'; // Import i18n config
import App from "./App.vue";
import {setup} from "@/helpers/setup.js"
import router from './router';
import "@/helpers/global-function.js"
import socket from "@/helpers/socket.js";
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import '/node_modules/primeflex/primeflex.css';
import ToastService from 'primevue/toastservice';
import ConfirmationService from 'primevue/confirmationservice';
import DataTable from 'primevue/datatable';
import Button from 'primevue/button';
import Column from 'primevue/column';
import DialogService from 'primevue/dialogservice';
window.t = i18n.global.t;

import './assets/style.css'

const app = createApp(App);


// Plugins
app
.use(router)
.use(PrimeVue,{
    theme: {
        preset: Aura
    }
});

app.use(ToastService);
app.component(Button, Button);
app.use(ConfirmationService);
app.use(DialogService);
app.provide("$socket", socket);


async function init() {
  await setup()
  router.isReady();
  app.mount("#app");

}

init();




