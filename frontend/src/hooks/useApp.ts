import { ref } from "vue";

 
const isAppLoadReady = ref(false)
 
export function useApp() {
 
 
  return { 
    
   isAppLoadReady
};
}
