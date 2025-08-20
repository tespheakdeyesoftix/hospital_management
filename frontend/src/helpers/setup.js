 
import { useApp } from '@/hooks/useApp.ts';
 
const  {isAppLoadReady} = useApp();

export async function setup(){
    
   
    await app.utils.getSystemSetting()
 
  

 isAppLoadReady.value = true;

}
 