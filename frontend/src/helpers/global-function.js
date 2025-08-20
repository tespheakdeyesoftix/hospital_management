 
import { getApi, getCount,getDoc,updateDoc,createDoc,deleteDoc,getDocList, postApi,submitDoc,getValue,setValue  } from "@/services/api-service.ts";
  import  * as utils from '@/helpers/utils';
  import  * as printing from '@/helpers/printing';
import { ref } from 'vue';
 
 
 

// Ensure the namespace exists
globalThis.app = globalThis.app || {};
 


globalThis.app.utils = utils;
globalThis.app.printing = printing;


globalThis.app.getDoc =  async function (DocType,DocName) {
  return await getDoc(DocType,DocName)
}
globalThis.app.getCount =  async function (DocType,filters) {
  return await getCount(DocType,filters)
}


globalThis.app.createDoc =  async function (DocType,params) {
  return await createDoc(DocType,params)
}

globalThis.app.getValue =  async function (DocType,name,fields) {
  return await getValue(DocType,name,fields)
}

globalThis.app.setValue =  async function (DocType,name,fields,value=null) {
  return await setValue(DocType,name,fields,value)
}


globalThis.app.deleteDoc =  async function (DocType,DocName) {
  return await deleteDoc(DocType,DocName)
}

globalThis.app.updateDoc =  async function (DocType,name,params) {
  return await updateDoc(DocType,name,params)
}

 
globalThis.app.getApi =  async function (api_url,param) {
  return await getApi(api_url,param)
}

 
globalThis.app.postApi =  async function (api_url,param) {
  return await postApi(api_url,param)
}

globalThis.app.sql =  async function (statement,params) {
  return await postApi("epos_restaurant_2023.api.api.sql",{
    sql_command:statement,
    params:params
  })
}

globalThis.app.getDocList =  async function (DocType,param) {
  return await getDocList(DocType,param)
}

globalThis.app.renameDoc =  async function (DocType,oldName,newName) {
  return await postApi("epos_restaurant_2023.api.api.rename_doc",{data:{doctype:DocType, old_name:oldName,new_name:newName}})
}
globalThis.app.submitDoc =  async function (doc) {
  return await submitDoc(doc)
}



globalThis.app.printService = null
 