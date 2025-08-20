
import WebSocketPrinter from "@/helpers/websocket-printer.js"


export function stripHtmlTags(text) {
  return text?.replace(/<[^>]*>/g, '');
}



export async function getSystemSetting(){

  const res =await app.getApi("setting.get_settings")
  
  if(res.data){
    
    app.setting = res.data;

    
    app.printService = new WebSocketPrinter({
      url: res.data.websocket_print_url,
      onConnect: () => {
         
      },
       onPrinterList: function (printers) {
        
      },
       onUpdate: (msg) => console.log("Message:", msg),


});
  }

  
}


export function onConfirm(options) {
    return new Promise((resolve) => {
        window.confirm.require({
            message: options.message || 'Are your sure you to process this transaction?',
            header: options.header || 'Confirm',
            icon: options.icon || 'pi pi-info-circle',
            rejectLabel: options.rejectLabel || 'Cancel',
            rejectProps: options.rejectProps || {
                label: 'Cancel',
                severity: 'secondary',
                outlined: true
            },
            acceptProps: options.acceptProps || {
                label: 'OK',
                severity: 'danger'
            },
            accept: () => resolve(true),
            reject: () => resolve(false)
        })
    })
}

export function Confirm(options) {
    return new Promise((resolve) => {
        window.confirm.require({
            message: options.message || 'Are your sure you to process this?',
            header: options.header || 'Confirm',
            icon: options.icon || 'pi pi-info-circle',
            rejectLabel: options.rejectLabel || 'Cancel',
            rejectProps: options.rejectProps || {
                label: 'Cancel',
                severity: 'secondary',
                outlined: true
            },
            acceptProps: options.acceptProps || {
                label: 'OK',
                severity: 'success'
            },
            accept: () => resolve(true),
            reject: () => resolve(false)
        })
    })
}


 export function openDialog(component, options = {},data={}) {
     options = {...options,modal:true}
    return new Promise((resolve) => {
      window.dialog.open(component, {
        props:options,
        data:{...data},
        onClose: (closeOptions) => {
          if (closeOptions && closeOptions.data) {
            resolve(closeOptions.data)  
          } else {
            resolve(false)             
          }
        }
      })
    })
  }