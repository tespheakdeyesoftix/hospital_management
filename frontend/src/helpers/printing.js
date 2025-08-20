 
export async function onPrint(options={
  doctype:"",
  docname:"", 
  template:"",
  printer_name:"",
  lang:"en",
  copy:1,
  show_loading:true
}){
  
  if (!options.printer_name){
    options.printer_name = "Cashier Printer"
  }
    
 
  const res = await app.postApi("printing.get_print_data",{
    doctype:options.doctype,
    docname:options.docname,
    template:options.template,
    return_type:"base64",
    lang: options.lang || "en"
    
  })

  if(res.data){
    for (let i = 1; i <= (options.copy || 1); i++) {

        app.printService.submit({
                    'type':  options.printer_name,
                    'url': 'file.pdf',
                    'file_content': res.data,
                });

        }
  }
    
}
 

export async function getPrinterNames(){
  
  let url = app.setting.pos_config.print_service_url.replace("wss","https")
  url =url.replace("ws","http")
  url =url.replace("printer","config.json")

 
   try {
      const options = {
        url: url,
      };
      const response = await CapacitorHttp.get(options);
      if (response.status === 200) {
         
        return response.data.printer.mappings
      } else {
        handleErrorMessage(response.data);
        throw new Error(response.data);
      }
    } catch (error) {
      app.showWarning("Cannot get printer list")
    }
}
 
  