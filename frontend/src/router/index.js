import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import QueueList from "@/views/QueueList.vue"; 
 
const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  }, 
  {
    path: "/queue",
    name: "queue",
    component: QueueList,
  },
  {
    path: "/queue-call",
    name: "QueueCall",
    component: () => import('@/views/queue_management/QueueCall.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: "/public-queue",
    name: "PublicQueueList",
    component: () => import('@/views/queue_management/PublicQueueList.vue'),
    meta: { requiresAuth: true }
  },  
  {
    path: "/pickup-queue-number",
    name: "PickupQueueNumber",
    component: () => import('@/views/queue_management/PickupQueueNumber.vue'),
    meta: { requiresAuth: true }
  },   
  {
    path: "/select-display-name",
    component: () => import('@/views/SelectDisplayName.vue'),
    meta: { requiresAuth: true }
  },   
  {
    path: "/select-counter",
    component: () => import('@/views/SelectCounter.vue'),
    meta: { requiresAuth: true }
  },   
];

const router = createRouter({
  
 history: createWebHistory("/frontend/"), 
  routes,
});


router.beforeEach(async (to, from, next) => {
  if(to.path ==="/public-queue"){
    if(!localStorage.getItem("display_name")){
      next("/select-display-name")    
    }else {
      next()
    }
  }
  else if (to.path === "/queue-call") {
    if (!localStorage.getItem("counter")) {
      next("/select-counter");
    } else {
      next();
    }
  } 
  else {
    next()
  }

})

export default router;
